"use client";

import { use, useEffect } from "react";
import { notFound, useRouter } from "next/navigation";
import { useLaunch } from "@/components/store/Launch";
import InviteStudio from "@/components/studio/InviteStudio";
import { saveDraft } from "@/components/studio/useDraft";
import { priceNow } from "@/lib/price";
import { track } from "@/lib/track";
import { formatPrice } from "@/lib/utils";
import { getTemplateBySlug } from "@/templates/registry";

export default function CreateInvitePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();
  const launch = useLaunch();
  const template = getTemplateBySlug(slug);
  useEffect(() => track("editor", slug), [slug]);
  if (!template?.isActive) notFound();

  return (
    <InviteStudio
      templateSlug={slug}
      title={template.name}
      subtitle="Type your details and watch your invitation change. It is saved on this device as you go."
      actionLabel={`Continue, ${formatPrice(priceNow(template.price, launch))}`}
      onAction={async (saved) => {
        if (!(await saveDraft(saved))) {
          throw new Error("This browser window can't save your details. Please open the site in a normal window, not a private one.");
        }
        router.push(`/checkout/${slug}`);
      }}
    />
  );
}
