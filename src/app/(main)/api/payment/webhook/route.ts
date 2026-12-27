import crypto from "node:crypto";
import { after, NextRequest, NextResponse } from "next/server";
import { PaymentError, settlePayment } from "@/lib/invite/deliver";
import { getRazorpay } from "@/lib/razorpay";

// POST /api/payment/webhook
// Razorpay calls this after every payment, so an invitation is delivered even
// when the customer's phone dies on the payment screen.
export async function POST(req: NextRequest) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Webhook is not set up" }, { status: 503 });

  const body = await req.text();
  const expected = crypto.createHmac("sha256", secret).update(body).digest();
  const given = Buffer.from(req.headers.get("x-razorpay-signature") ?? "", "hex");
  if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const payment = JSON.parse(body)?.payload?.payment?.entity;
  if (!payment?.id || !payment.order_id) return NextResponse.json({ ok: true });

  try {
    const { receipt } = await getRazorpay().orders.fetch(payment.order_id);
    // The same Razorpay account may take payments for other things
    if (!receipt?.startsWith("PI-")) return NextResponse.json({ ok: true });
    const { sendEmail } = await settlePayment(receipt, payment.order_id, payment.id);
    after(sendEmail);
    return NextResponse.json({ ok: true });
  } catch (error) {
    // Razorpay retries on 5xx only. A payment that doesn't match never will.
    if (error instanceof PaymentError && error.status < 500) return NextResponse.json({ ok: true, ignored: error.message });
    console.error("Webhook error:", error);
    return NextResponse.json({ error: "Try again" }, { status: 500 });
  }
}
