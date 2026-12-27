import { NextResponse } from "next/server";
import { getLaunch } from "@/lib/launch";

export const dynamic = "force-dynamic";

// GET /api/launch  → today's launch price and the places left
export async function GET() {
  return NextResponse.json(await getLaunch());
}
