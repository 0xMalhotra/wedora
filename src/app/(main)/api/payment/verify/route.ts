import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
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

    // Update order status in Supabase
    const cookieStore = await cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll() {},
        },
      }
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
      // We don't fail the payment verify if DB update fails, but we log it.
    } else {
      // If DB update succeeded, send order confirmation email
      // We need to fetch the order first to get the customer name and email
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
