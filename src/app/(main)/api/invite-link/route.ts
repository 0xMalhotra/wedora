import { NextRequest, NextResponse } from "next/server";
import { nextFreeLink } from "@/lib/invite/deliver";
import { linkFor } from "@/lib/invite/draft";
import { createAdminClient } from "@/lib/supabase/admin";

// GET /api/invite-link?bride=…&groom=… → the link this couple would get right now
export async function GET(req: NextRequest) {
  const bride = (req.nextUrl.searchParams.get("bride") ?? "").slice(0, 60);
  const groom = (req.nextUrl.searchParams.get("groom") ?? "").slice(0, 60);
  if (!linkFor(bride, groom)) return NextResponse.json({ link: null });
  return NextResponse.json({ link: await nextFreeLink(createAdminClient(), bride, groom) });
}
