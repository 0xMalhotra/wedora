import { notFound, permanentRedirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

/** Old links, /i/simran-weds-arjun and /i/PI-123, go to the short address. */
export default async function OldInviteLink({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!/^PI-/.test(slug)) permanentRedirect(`/${encodeURIComponent(slug)}`);
  const { data } = await createAdminClient().from("wedding_details").select("url_slug").eq("order_id", slug).maybeSingle();
  if (!data?.url_slug) notFound();
  permanentRedirect(`/${data.url_slug}`);
}
