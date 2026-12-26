import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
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

    const { templateSlug, customerEmail, customerName } = await req.json();
    const template = getTemplateBySlug(templateSlug);
    if (!template || !customerEmail || !customerName) return fail("Missing required fields", 400);

    // The price always comes from the server. A price sent by the browser is ignored.
    const orderId = `PI-${Date.now()}-${crypto.randomBytes(5).toString("hex")}`;
    const razorpayOrder = await getRazorpay().orders.create({
      amount: template.price * 100,
      currency: "INR",
      receipt: orderId,
      notes: { templateSlug: template.slug },
    });

    const { error } = await createAdminClient().from("orders").insert({
      id: orderId,
      user_id: user.id,
      template_name: template.name,
      template_slug: template.slug,
      customer_name: customerName,
      customer_email: customerEmail,
      amount: template.price,
      payment_status: "pending",
      order_status: "pending_payment",
    });
    if (error) {
      console.error("Order insert failed:", error);
      return fail("We could not create your order. Please try again.", 500);
    }

    return NextResponse.json({
      success: true,
      orderId,
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: "INR",
    });
  } catch (error) {
    console.error("Create order error:", error);
    return fail("We could not start the payment. Please try again.", 500);
  }
}
