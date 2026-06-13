import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { sendOrderConfirmationEmail } from "@/lib/email";

// Create a Supabase client that can reliably update orders.
// Prefers service role key (bypasses RLS), falls back to cookie-based auth.
async function createAdminSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (serviceKey) {
    return createClient(url, serviceKey);
  }

  // Fallback: use cookie-based auth with anon key
  const cookieStore = await cookies();
  return createServerClient(
    url,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {}
        },
      },
    }
  );
}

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
    const supabase = await createAdminSupabase();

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
      console.error("Failed to update order status:", JSON.stringify(updateError));
      return NextResponse.json(
        { success: false, error: "Failed to update order. Please contact support with order ID: " + orderId },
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
        orderData.template_slug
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
