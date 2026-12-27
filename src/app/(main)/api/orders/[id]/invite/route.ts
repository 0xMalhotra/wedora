import { NextRequest, NextResponse } from "next/server";
import { deliverInvite } from "@/lib/invite/deliver";
import { cleanDraft, draftProblems, draftToRow } from "@/lib/invite/draft";
import { cleanMedia, mediaToRow } from "@/lib/invite/media";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

const fail = (error: string, status: number) => NextResponse.json({ success: false, error }, { status });

// PUT /api/orders/[id]/invite: change a paid invitation. Its link stays the same.
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return fail("Please sign in again.", 401);

    const { data: order } = await supabase.from("orders").select("id, user_id, payment_status").eq("id", id).single();
    if (!order || order.user_id !== user.id) return fail("Order not found", 404);
    if (order.payment_status !== "paid") return fail("This order has not been paid for yet.", 402);

    const body = await req.json();
    const draft = cleanDraft(body.draft);
    const problems = draftProblems(draft);
    if (problems.length) return fail(`Still needed: ${problems.join(", ")}.`, 400);

    const { error } = await createAdminClient()
      .from("wedding_details")
      .upsert({ order_id: order.id, ...draftToRow(draft), ...mediaToRow(cleanMedia(order.id, body.media)) }, { onConflict: "order_id" });
    if (error) {
      console.error("Invitation update failed:", error);
      return fail("We could not save your changes. Please try again.", 500);
    }
    const { link } = await deliverInvite(order.id);
    return NextResponse.json({ success: true, link });
  } catch (error) {
    console.error("Invitation update error:", error);
    return fail("We could not save your changes. Please try again.", 500);
  }
}
