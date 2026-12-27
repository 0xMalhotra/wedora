import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { cleanDraft } from "@/lib/invite/draft";
import { PREVIEW_DAYS } from "@/lib/invite/preview";
import { createAdminClient } from "@/lib/supabase/admin";
import { getTemplateBySlug } from "@/templates/registry";

const fail = (error: string, status: number) => NextResponse.json({ success: false, error }, { status });
const HOURLY = 400;

// POST /api/previews  { templateSlug, draft }  → a free link that shows the invitation with a preview mark
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const template = getTemplateBySlug(body?.templateSlug);
  const draft = cleanDraft(body?.draft);
  if (!template?.isActive) return fail("That design is not available.", 400);
  if (!draft.brideName || !draft.groomName) return fail("Type both names first.", 400);

  const admin = createAdminClient();
  const hourAgo = new Date(Date.now() - 3_600_000).toISOString();
  const { data: recent } = await admin.from("previews").select("id").gte("created_at", hourAgo).limit(HOURLY);
  if ((recent?.length ?? 0) >= HOURLY) return fail("Too many previews are being made right now. Please try again in a few minutes.", 429);

  const id = crypto.randomBytes(8).toString("base64url").replace(/[-_]/g, "x").toLowerCase();
  // The phone number is only useful once the invitation is real
  const { error } = await admin.from("previews").insert({ id, template_slug: template.slug, draft: { ...draft, rsvpWhatsApp: "" } });
  if (error) {
    console.error("Preview not saved:", error);
    return fail("We could not make the link. Please try again.", 500);
  }
  await admin.from("previews").delete().lt("created_at", new Date(Date.now() - PREVIEW_DAYS * 86_400_000).toISOString());
  return NextResponse.json({ success: true, link: `p/${id}` });
}
