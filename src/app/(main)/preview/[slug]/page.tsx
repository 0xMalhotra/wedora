"use client";

import { use } from "react";
import { notFound, useRouter } from "next/navigation";
import InviteStudio from "@/components/studio/InviteStudio";
import { saveDraft } from "@/components/studio/useDraft";
import { formatPrice } from "@/lib/utils";
import { getTemplateBySlug } from "@/templates/registry";

export default function CreateInvitePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();
  const template = getTemplateBySlug(slug);
  if (!template?.isActive) notFound();

  return (
    <InviteStudio
      templateSlug={slug}
      title={template.name}
      subtitle="Type your details and watch your invitation change. It is saved on this device as you go."
      actionLabel={`Continue, ${formatPrice(template.price)}`}
      onAction={async (saved) => {
        if (!(await saveDraft(saved))) {
          throw new Error("This browser window can't save your details. Please open the site in a normal window, not a private one.");
        }
        router.push(`/checkout/${slug}`);
      }}
    />
  );
}
