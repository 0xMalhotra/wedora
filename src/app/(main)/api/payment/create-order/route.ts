import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import Razorpay from "razorpay";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

const razorpay = new Razorpay({
  key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

// POST /api/payment/create-order
export async function POST(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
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

    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { templateSlug, templateName, amount, customerEmail, customerName, customerPhone } = body;

    if (!templateSlug || !templateName || !amount || !customerEmail || !customerName) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Generate a unique order ID
    const orderId = `PI-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;

    // Create order via Razorpay SDK:
    const razorpayOrder = await razorpay.orders.create({
      amount,
      currency: "INR",
      receipt: orderId,
    });

    const razorpayOrderId = razorpayOrder.id;

    // Create order in Supabase
    const { error: dbError } = await supabase.from('orders').insert({
      id: orderId,
      user_id: session.user.id,
      template_name: templateName,
      template_slug: templateSlug,
      customer_name: customerName,
      customer_email: customerEmail,
      amount: amount / 100, // Store in INR, not paise
      payment_status: 'pending',
      order_status: 'pending_payment',
    });

    if (dbError) {
      console.error("Database error inserting order:", dbError);
      return NextResponse.json(
        { success: false, error: "Database Error: " + dbError.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      orderId,
      razorpayOrderId,
      amount,
      currency: "INR",
    });
  } catch (error: any) {
    console.error("Create order error:", error);
    return NextResponse.json(
      { success: false, error: "Server Error: " + (error.message || "Unknown") },
      { status: 500 }
    );
  }
}
