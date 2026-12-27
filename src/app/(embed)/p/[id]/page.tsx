import { cache } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import EnvelopeWrapper from "@/components/shared/EnvelopeWrapper";
import GlobalAnimationsWrapper from "@/components/shared/animations/GlobalAnimationsWrapper";
import { cleanDraft } from "@/lib/invite/draft";
import { PREVIEW_DAYS } from "@/lib/invite/preview";
import { withSample } from "@/lib/invite/sample";
import { createAdminClient } from "@/lib/supabase/admin";
import { getTemplateBySlug } from "@/templates/registry";
import { posterOf } from "@/lib/playable";
import InviteExtras from "@/templates/shared/InviteExtras";
import "./preview.css";

export const dynamic = "force-dynamic";

const getPreview = cache(async (id: string) => {
  if (!/^[a-z0-9]{8,14}$/.test(id)) return null;
  const { data } = await createAdminClient().from("previews").select("template_slug, draft, created_at").eq("id", id).maybeSingle();
  const template = data && getTemplateBySlug(data.template_slug);
  if (!template || Date.now() - Date.parse(data.created_at) > PREVIEW_DAYS * 86_400_000) return null;
  return { template, draft: cleanDraft(data.draft) };
});

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const preview = await getPreview((await params).id);
  if (!preview) return { title: "Preview", robots: { index: false } };
  const { draft, template } = preview;
  const title = `${draft.brideName} & ${draft.groomName}: invitation preview`;
  const description = `How your invitation could look in the ${template.name} design.`;
  return { title: { absolute: title }, description, openGraph: { title, description, images: posterOf(template.slug) }, robots: { index: false, follow: false } };
}

/** What a couple sends to each other before buying. */
export default async function PreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const preview = await getPreview((await params).id);
  if (!preview) {
    return (
      <div className="pv-gone">
        <h1>This preview has ended</h1>
        <p>Free previews stay online for {PREVIEW_DAYS} days. You can make a new one in a minute.</p>
        <Link href="/templates">Choose a design</Link>
      </div>
    );
  }
  const { template, draft } = preview;
  const props = withSample(draft);
  const Template = (await template.component()).default;
  return (
    <>
      <EnvelopeWrapper slug={template.slug}>
        <GlobalAnimationsWrapper slug={template.slug}>
          <Template {...props} />
          <InviteExtras slug={template.slug} invite={props} />
        </GlobalAnimationsWrapper>
      </EnvelopeWrapper>
      <div className="pv-mark" aria-hidden />
      <aside className="pv-bar">
        <p><b>Preview</b> Not the final invitation</p>
        <Link href={`/preview/${template.slug}?utm_source=shared-preview`}>Make yours</Link>
      </aside>
    </>
  );
}
