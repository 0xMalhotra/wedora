import crypto from "node:crypto";
import Razorpay from "razorpay";

let client: Razorpay | null = null;

export function getRazorpay() {
  client ??= new Razorpay({
    key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
    key_secret: process.env.RAZORPAY_KEY_SECRET!,
  });
  return client;
}

/** Proves that Razorpay itself issued this order and payment pair. */
export function isValidSignature(razorpayOrderId: string, paymentId: string, signature: string) {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) return false;
  const expected = crypto.createHmac("sha256", secret).update(`${razorpayOrderId}|${paymentId}`).digest();
  const given = Buffer.from(signature, "hex");
  return given.length === expected.length && crypto.timingSafeEqual(given, expected);
}
