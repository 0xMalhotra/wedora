import { after, NextRequest, NextResponse } from "next/server";
import { settlePayment } from "@/lib/invite/deliver";
import { getRazorpay } from "@/lib/razorpay";
import { createClient } from "@/lib/supabase/server";

// POST /api/payment/recover { orderId }
// "My Orders" calls this for unpaid orders: if Razorpay did receive the money
// but this site never heard back, the invitation is delivered now.
export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ paid: false }, { status: 401 });

    const { orderId } = await req.json();
    const { data: order } = await supabase.from("orders").select("id, user_id, payment_status").eq("id", String(orderId)).single();
    if (!order || order.user_id !== user.id) return NextResponse.json({ paid: false }, { status: 404 });

    const razorpay = getRazorpay();
    const { items } = await razorpay.orders.all({ receipt: order.id });
    for (const rzpOrder of items) {
      const payments = await razorpay.orders.fetchPayments(rzpOrder.id);
      const good = payments.items.find((p) => p.status === "captured" || p.status === "authorized");
      if (good) {
        const { link, sendEmail } = await settlePayment(order.id, rzpOrder.id, good.id);
        after(sendEmail);
        return NextResponse.json({ paid: true, link });
      }
    }
    return NextResponse.json({ paid: false });
  } catch (error) {
    console.error("Recover payment error:", error);
    return NextResponse.json({ paid: false }, { status: 500 });
  }
}
