import { after, NextRequest, NextResponse } from "next/server";
import { sendOrderConfirmationEmail } from "@/lib/email";
import { getRazorpay, isValidSignature } from "@/lib/razorpay";
import { createAdminClient } from "@/lib/supabase/admin";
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

    if (!isValidSignature(razorpay_order_id, razorpay_payment_id, razorpay_signature)) {
      return fail("Invalid payment signature", 400);
    }

    const { data: order } = await supabase
      .from("orders")
      .select("id, user_id, template_slug, template_name, customer_name, customer_email, payment_status")
      .eq("id", orderId)
      .single();
    if (!order || order.user_id !== user.id) return fail("Order not found", 404);

    const done = NextResponse.json({ success: true, orderId, redirectUrl: `/order/${orderId}/details` });
    if (order.payment_status === "paid") return done;

    // A genuine signature only proves that some payment happened. Ask Razorpay
    // whether it was for this very order and design, so it can't unlock another.
    const razorpay = getRazorpay();
    const [paidOrder, payment] = await Promise.all([
      razorpay.orders.fetch(razorpay_order_id),
      razorpay.payments.fetch(razorpay_payment_id),
    ]);
    const matches =
      paidOrder.receipt === order.id &&
      paidOrder.notes?.templateSlug === order.template_slug &&
      payment.order_id === razorpay_order_id &&
      Number(payment.amount) === Number(paidOrder.amount) &&
      payment.currency === "INR";
    if (!matches) return fail("This payment belongs to a different order.", 400);

    if (payment.status === "authorized") {
      await razorpay.payments.capture(razorpay_payment_id, payment.amount, "INR");
    } else if (payment.status !== "captured") {
      return fail("The payment has not gone through.", 402);
    }

    const admin = createAdminClient();
    const { data: updated, error } = await admin
      .from("orders")
      .update({ order_status: "awaiting_details", payment_status: "paid" })
      .eq("id", order.id)
      .select("id");
    if (error || !updated?.length) {
      console.error("Paid order could not be updated:", order.id, razorpay_payment_id, error);
      return fail(`Your payment was received, but we could not update the order. Please contact us with order ID ${order.id}.`, 500);
    }

    if (order.customer_email) {
      after(() => sendOrderConfirmationEmail(order.customer_email, order.customer_name || "Customer", order.id, order.template_name));
    }
    return done;
  } catch (error) {
    console.error("Verify payment error:", error);
    return fail("We could not confirm the payment. If money was deducted, please contact us.", 500);
  }
}
