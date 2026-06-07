import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import Razorpay from "razorpay";

const razorpay = new Razorpay({
  key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

// POST /api/payment/create-order
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { templateSlug, amount, customerEmail, customerName, customerPhone } = body;

    if (!templateSlug || !amount || !customerEmail || !customerName) {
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

    // In production, also create order in Supabase:
    // await supabase.from('orders').insert({
    //   id: orderId,
    //   template_id: templateSlug,
    //   customer_email: customerEmail,
    //   customer_name: customerName,
    //   customer_phone: customerPhone,
    //   amount,
    //   status: 'pending_payment',
    // });

    return NextResponse.json({
      success: true,
      orderId,
      razorpayOrderId,
      amount,
      currency: "INR",
    });
  } catch (error) {
    console.error("Create order error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
