import { createAdminClient } from "@/lib/supabase/admin";
import { getTemplateBySlug } from "@/templates/registry";
import { STEPS, type Step } from "./track";

const text = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[^\w.@ -]/g, "").slice(0, max) : "");

export function cleanVisit(input: unknown) {
  const v = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const visitor = /^[0-9a-f-]{36}$/.test(String(v.visitor)) ? String(v.visitor) : null;
  return visitor ? { visitor, source: text(v.source, 40) || "direct" } : null;
}

/** Statistics must never get in the way of a customer, so problems are only logged. */
export async function saveVisit(input: unknown, step: unknown, design?: unknown) {
  const visit = cleanVisit(input);
  if (!visit || !STEPS.includes(step as Step)) return;
  try {
    const { error } = await createAdminClient()
      .from("visits")
      .insert({ ...visit, step, design: getTemplateBySlug(String(design)) ? design : null });
    if (error) throw error;
  } catch (error) {
    console.error("Visit not counted:", error);
  }
}
