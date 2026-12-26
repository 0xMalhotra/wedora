import { NextRequest, NextResponse } from "next/server";
import { isAdminEmail } from "@/lib/admin";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

// GET /api/admin/orders         → every order
// GET /api/admin/orders?id=PI-… → one order with its wedding details
export async function GET(req: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!isAdminEmail(user?.email)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const admin = createAdminClient();
  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    const { data, error } = await admin.from("orders").select("*").order("created_at", { ascending: false });
    if (error) return NextResponse.json({ error: "Could not load orders" }, { status: 500 });
    return NextResponse.json({ orders: data });
  }

  const [{ data: order }, { data: details }] = await Promise.all([
    admin.from("orders").select("*").eq("id", id).maybeSingle(),
    admin.from("wedding_details").select("*").eq("order_id", id).maybeSingle(),
  ]);
  if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 });
  return NextResponse.json({ order, details });
}
