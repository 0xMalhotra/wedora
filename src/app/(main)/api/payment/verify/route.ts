import { after, NextRequest, NextResponse } from "next/server";
import { PaymentError, settlePayment } from "@/lib/invite/deliver";
import { isValidSignature } from "@/lib/razorpay";
import { createClient } from "@/lib/supabase/server";

const fail = (error: string, status: number) => NextResponse.json({ success: false, error }, { status });

// POST /api/payment/verify
export async function POST(req: NextRequest) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = await req.json();
    if (![razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId].every((v) => typeof v === "string" && v)) {
      return fail("Missing payment verification fields", 400);
    }

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return fail("Please sign in again.", 401);
    if (!isValidSignature(razorpay_order_id, razorpay_payment_id, razorpay_signature)) return fail("Invalid payment signature", 400);

    const { data: order } = await supabase.from("orders").select("id, user_id").eq("id", orderId).single();
    if (!order || order.user_id !== user.id) return fail("Order not found", 404);

    const { link, sendEmail } = await settlePayment(orderId, razorpay_order_id, razorpay_payment_id);
    after(sendEmail);
    return NextResponse.json({ success: true, orderId, link, redirectUrl: link ? `/order/${orderId}/complete` : `/order/${orderId}/details` });
  } catch (error) {
    if (error instanceof PaymentError) return fail(error.message, error.status);
    console.error("Verify payment error:", error);
    return fail("We could not confirm the payment. If money was deducted, open My Orders in a minute: it checks again.", 500);
  }
}
