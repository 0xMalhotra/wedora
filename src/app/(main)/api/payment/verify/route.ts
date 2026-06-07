import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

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

    // In production, update order status in Supabase:
    // await supabase.from('orders').update({
    //   status: 'awaiting_details',
    // }).eq('id', orderId);
    //
    // await supabase.from('payments').insert({
    //   order_id: orderId,
    //   razorpay_order_id,
    //   razorpay_payment_id,
    //   razorpay_signature,
    //   status: 'captured',
    // });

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
