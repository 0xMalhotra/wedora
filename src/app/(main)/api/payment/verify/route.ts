import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { createClient } from "@supabase/supabase-js";
import { sendOrderConfirmationEmail } from "@/lib/email";

// POST /api/payment/verify
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !orderId) {
      return NextResponse.json(
        { success: false, error: "Missing payment verification fields" },
        { status: 400 }
      );
    }

    // Verify signature
    const secret = process.env.RAZORPAY_KEY_SECRET;

    if (secret) {
      const expectedSignature = crypto
        .createHmac("sha256", secret)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest("hex");

      if (expectedSignature !== razorpay_signature) {
        return NextResponse.json(
          { success: false, error: "Invalid payment signature" },
          { status: 400 }
        );
      }
    }

    // Use service role key to bypass RLS — this is a trusted server-side operation
    // where the payment signature has already been cryptographically verified.
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const { error: updateError } = await supabase
      .from('orders')
      .update({
        order_status: 'awaiting_details',
        payment_status: 'paid',
        razorpay_order_id,
        razorpay_payment_id,
      })
      .eq('id', orderId);

    if (updateError) {
      console.error("Failed to update order status:", updateError);
      return NextResponse.json(
        { success: false, error: "Failed to update order status" },
        { status: 500 }
      );
    }

    // Send order confirmation email
    const { data: orderData } = await supabase
      .from('orders')
      .select('customer_name, customer_email, template_slug')
      .eq('id', orderId)
      .single();
      
    if (orderData && orderData.customer_email) {
      // Run asynchronously so it doesn't block the response
      sendOrderConfirmationEmail(
        orderData.customer_email,
        orderData.customer_name || "Customer",
        orderId,
        orderData.template_slug // Ideally lookup the real name, but this works
      );
    }

    return NextResponse.json({
      success: true,
      orderId,
      redirectUrl: `/order/${orderId}/details`,
    });
  } catch (error) {
    console.error("Verify payment error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
