import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { cleanDraft, draftProblems, draftToRow } from "@/lib/invite/draft";
import { getLaunch } from "@/lib/launch";
import { priceNow } from "@/lib/price";
import { cleanVisit } from "@/lib/visits";
import { cleanMedia, mediaToRow } from "@/lib/invite/media";
import { getRazorpay } from "@/lib/razorpay";
import { createAdminClient, hasAdminKey } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { getTemplateBySlug } from "@/templates/registry";

const fail = (error: string, status: number) => NextResponse.json({ success: false, error }, { status });

// POST /api/payment/create-order
export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return fail("Please sign in again.", 401);

    // Never take money for an order the server would be unable to mark as paid.
    if (!hasAdminKey() || !process.env.RAZORPAY_KEY_SECRET) {
      console.error("Payments are off: set SUPABASE_SERVICE_ROLE_KEY and RAZORPAY_KEY_SECRET.");
      return fail("Payments are not available right now. Please message us on WhatsApp.", 503);
    }

    const { templateSlug, customerEmail, customerName, customerPhone, draft: rawDraft, media: rawMedia, expected, visit } = await req.json();
    const template = getTemplateBySlug(templateSlug);
    if (!template?.isActive || !customerEmail || !customerName) return fail("Missing required fields", 400);

    const draft = cleanDraft(rawDraft);
    const problems = draftProblems(draft);
    if (problems.length) return fail(`Please complete your invitation first: ${problems.join(", ")}.`, 400);

    // The price always comes from the server. The browser only says what the customer was shown,
    // so nobody is charged more than they agreed to when the launch price has just run out.
    const price = priceNow(template.price, await getLaunch());
    if (Number(expected) !== price) {
      return NextResponse.json({ success: false, price, error: `The price has changed to ₹${price.toLocaleString("en-IN")}. Press pay again if that is fine.` }, { status: 409 });
    }

    const orderId = `PI-${Date.now()}-${crypto.randomBytes(5).toString("hex")}`;
    const razorpayOrder = await getRazorpay().orders.create({
      amount: price * 100,
      currency: "INR",
      receipt: orderId,
      notes: { templateSlug: template.slug, ...(cleanVisit(visit) ?? {}) },
    });

    const admin = createAdminClient();
    const { error } = await admin.from("orders").insert({
      id: orderId,
      user_id: user.id,
      template_name: template.name,
      template_slug: template.slug,
      customer_name: String(customerName).slice(0, 100),
      customer_email: String(customerEmail).slice(0, 200),
      customer_phone: String(customerPhone ?? "").slice(0, 20) || null,
      amount: price,
      payment_status: "pending",
      order_status: "pending_payment",
    });
    // Saved before paying, so delivery needs nothing more from the customer's browser.
    const { error: detailsError } = error
      ? { error }
      : await admin.from("wedding_details").insert({ order_id: orderId, ...draftToRow(draft), ...mediaToRow(cleanMedia(orderId, rawMedia)) });
    if (error || detailsError) {
      console.error("Order insert failed:", error ?? detailsError);
      if (!error) await admin.from("orders").delete().eq("id", orderId).eq("payment_status", "pending");
      return fail("We could not create your order. Please try again.", 500);
    }

    return NextResponse.json({ success: true, orderId, razorpayOrderId: razorpayOrder.id, amount: razorpayOrder.amount, currency: "INR" });
  } catch (error) {
    console.error("Create order error:", error);
    return fail("We could not start the payment. Please try again.", 500);
  }
}
