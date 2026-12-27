import crypto from "node:crypto";
import { sendInviteReadyEmail, sendOrderConfirmationEmail } from "@/lib/email";
import { getRazorpay } from "@/lib/razorpay";
import { createAdminClient } from "@/lib/supabase/admin";
import { saveVisit } from "@/lib/visits";
import { linkFor } from "./draft";

type Admin = ReturnType<typeof createAdminClient>;

/** The first free link for these names: simran-weds-arjun, then simran-weds-arjun-2, … */
export async function nextFreeLink(admin: Admin, brideName: string, groomName: string) {
  const base = linkFor(brideName, groomName);
  if (!base) return `wedding-${crypto.randomBytes(3).toString("hex")}`;
  const { data } = await admin.from("wedding_details").select("url_slug").like("url_slug", `${base}%`);
  const taken = new Set((data ?? []).map((r) => r.url_slug));
  if (!taken.has(base)) return base;
  let n = 2;
  while (taken.has(`${base}-${n}`)) n++;
  return `${base}-${n}`;
}

/**
 * Puts a paid order's invitation online and returns its link. Safe to call more
 * than once: an invitation keeps the link it already has. Returns null when the
 * order was paid but has no details yet.
 */
export async function deliverInvite(orderId: string): Promise<{ link: string | null; isNew: boolean }> {
  const admin = createAdminClient();
  const [{ data: order }, { data: details }] = await Promise.all([
    admin.from("orders").select("id, payment_status, order_status").eq("id", orderId).single(),
    admin.from("wedding_details").select("id, bride_name, groom_name, url_slug").eq("order_id", orderId).maybeSingle(),
  ]);
  if (order?.payment_status !== "paid") throw new Error(`Order ${orderId} is not paid`);
  if (!details?.bride_name || !details.groom_name) return { link: null, isNew: false };

  let link: string | null = details.url_slug;
  // Two couples with the same names can pay in the same second. The database
  // refuses the duplicate, so look again.
  for (let attempt = 0; !link && attempt < 5; attempt++) {
    const candidate = await nextFreeLink(admin, details.bride_name, details.groom_name);
    const { data, error } = await admin
      .from("wedding_details")
      .update({ url_slug: candidate })
      .eq("id", details.id)
      .is("url_slug", null)
      .select("url_slug");
    if (error && error.code !== "23505") throw new Error(error.message);
    if (data?.length) link = candidate;
    else if (!error) {
      // Another request delivered it first
      const { data: now } = await admin.from("wedding_details").select("url_slug").eq("id", details.id).single();
      link = now?.url_slug ?? null;
    }
  }
  if (!link) throw new Error(`No free link for order ${orderId}`);

  const isNew = order.order_status !== "completed";
  if (isNew) {
    const { error } = await admin.from("orders").update({ order_status: "completed" }).eq("id", orderId);
    if (error) throw new Error(error.message);
  }
  return { link, isNew };
}

export class PaymentError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

/**
 * Checks a payment with Razorpay itself, marks the order as paid and delivers.
 * Used by the checkout page, the Razorpay webhook and the recovery check.
 */
export async function settlePayment(orderId: string, razorpayOrderId: string, paymentId: string) {
  const admin = createAdminClient();
  const { data: order } = await admin
    .from("orders")
    .select("id, template_slug, template_name, customer_name, customer_email, payment_status")
    .eq("id", orderId)
    .single();
  if (!order) throw new PaymentError("Order not found", 404);

  const firstTime = order.payment_status !== "paid";
  if (firstTime) {
    // A genuine payment must also be for this very order and design, so that a
    // cheap one can't unlock an expensive one.
    const razorpay = getRazorpay();
    const [paidOrder, payment] = await Promise.all([razorpay.orders.fetch(razorpayOrderId), razorpay.payments.fetch(paymentId)]);
    const matches =
      paidOrder.receipt === order.id &&
      paidOrder.notes?.templateSlug === order.template_slug &&
      payment.order_id === razorpayOrderId &&
      Number(payment.amount) === Number(paidOrder.amount) &&
      payment.currency === "INR";
    if (!matches) throw new PaymentError("This payment belongs to a different order.", 400);
    if (payment.status === "authorized") await razorpay.payments.capture(paymentId, payment.amount, "INR");
    else if (payment.status !== "captured") throw new PaymentError("The payment has not gone through.", 402);

    const { data, error } = await admin
      .from("orders")
      .update({ payment_status: "paid", order_status: "awaiting_details" })
      .eq("id", order.id)
      .select("id");
    await saveVisit(paidOrder.notes, "paid", order.template_slug);
    if (error || !data?.length) {
      console.error("Paid order could not be updated:", order.id, paymentId, error);
      throw new PaymentError(`Your payment was received, but we could not update the order. Please contact us with order ID ${order.id}.`, 500);
    }
  }

  const { link, isNew } = await deliverInvite(order.id);
  const name = order.customer_name || "there";
  const sendEmail = async () => {
    if (!order.customer_email) return;
    if (link && isNew) await sendInviteReadyEmail(order.customer_email, name, order.template_name, order.id, link);
    else if (!link && firstTime) await sendOrderConfirmationEmail(order.customer_email, name, order.id, order.template_name);
  };
  return { link, sendEmail };
}
