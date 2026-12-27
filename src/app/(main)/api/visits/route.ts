import { NextRequest, NextResponse } from "next/server";
import { saveVisit } from "@/lib/visits";

// POST /api/visits  → counts one step of an anonymous visit
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  // "paid" is only ever counted by the server
  if (body && body.step !== "paid") await saveVisit(body, body.step, body.design);
  return new NextResponse(null, { status: 204 });
}
