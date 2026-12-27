import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EnvelopeWrapper from "@/components/shared/EnvelopeWrapper";
import GlobalAnimationsWrapper from "@/components/shared/animations/GlobalAnimationsWrapper";
import { draftToProps, rowToDraft } from "@/lib/invite/draft";
import { createAdminClient } from "@/lib/supabase/admin";
import { getTemplateBySlug } from "@/templates/registry";
import InviteExtras from "@/templates/shared/InviteExtras";

// wedora.com/simran-weds-arjun
// Always read fresh: a corrected venue must reach guests immediately
export const dynamic = "force-dynamic";

const getInvite = cache(async (link: string) => {
  // Every other unknown address on the site lands here too. Don't ask the database about those.
  if (!/^[a-z0-9]+(-[a-z0-9]+)+$/.test(link) || link.length > 90) return null;
  const { data } = await createAdminClient().from("wedding_details").select("*, orders!inner(template_slug)").eq("url_slug", link).maybeSingle();
  return data;
});

export async function generateMetadata({ params }: { params: Promise<{ invite: string }> }): Promise<Metadata> {
  const data = await getInvite((await params).invite);
  if (!data) return { title: "Page not found", robots: { index: false } };
  const title = `${data.bride_name} & ${data.groom_name} - Wedding Invitation`;
  const description = `You are invited to the wedding of ${data.bride_name} and ${data.groom_name}.`;
  return {
    title: { absolute: title },
    description,
    openGraph: { title, description, type: "website" },
    // Family names and venues should not turn up in search results
    robots: { index: false, follow: false },
  };
}

export default async function InvitePage({ params }: { params: Promise<{ invite: string }> }) {
  const data = await getInvite((await params).invite);
  const template = data && getTemplateBySlug(data.orders.template_slug);
  if (!template) notFound();

  const Template = (await template.component()).default;
  const { draft, media } = rowToDraft(data);
  const props = draftToProps(
    // An empty venue on a function means the main venue
    { ...draft, events: draft.events.map((e) => ({ ...e, date: e.date || draft.weddingDate, venue: e.venue || draft.venue })) },
    media,
  );

  return (
    <EnvelopeWrapper slug={template.slug}>
      <GlobalAnimationsWrapper slug={template.slug}>
        <Template {...props} />
        <InviteExtras slug={template.slug} invite={props} />
      </GlobalAnimationsWrapper>
    </EnvelopeWrapper>
  );
}
