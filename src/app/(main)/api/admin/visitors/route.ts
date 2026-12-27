import { NextRequest, NextResponse } from "next/server";
import { isAdminEmail } from "@/lib/admin";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

// GET /api/admin/visitors?days=7  → visitors at each step, by where they came from
export async function GET(req: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!isAdminEmail(user?.email)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const days = Math.min(90, Math.max(1, Number(req.nextUrl.searchParams.get("days")) || 7));
  const { data, error } = await createAdminClient().rpc("visit_funnel", { days });
  if (error) return NextResponse.json({ error: "Could not load visitors" }, { status: 500 });
  return NextResponse.json({ rows: data });
}
