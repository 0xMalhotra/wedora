"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import InviteStudio from "@/components/studio/InviteStudio";
import { emptyMedia, planUploads, uploadAll } from "@/components/studio/media";
import type { SavedDraft } from "@/components/studio/useDraft";
import { emptyDraft, rowToDraft } from "@/lib/invite/draft";
import { createClient } from "@/lib/supabase/client";

interface Loaded {
  templateSlug: string;
  templateName: string;
  link: string | null;
  saved: SavedDraft;
}

/** Edit a paid invitation: fix a typo, move a time, swap a photo. */
export default function EditInvitePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [supabase] = useState(createClient);
  const [order, setOrder] = useState<Loaded | null>(null);

  useEffect(() => {
    (async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return router.replace(`/login?redirect=${encodeURIComponent(`/order/${id}/details`)}`);
      const [{ data }, { data: details }] = await Promise.all([
        supabase.from("orders").select("template_slug, template_name, payment_status").eq("id", id).maybeSingle(),
        supabase.from("wedding_details").select("*").eq("order_id", id).maybeSingle(),
      ]);
      if (data?.payment_status !== "paid") return router.replace("/dashboard");
      const saved = details ? rowToDraft(details) : null;
      setOrder({
        templateSlug: data.template_slug,
        templateName: data.template_name,
        link: details?.url_slug ?? null,
        saved: saved
          ? { draft: saved.draft, media: { bride: saved.media.bride ?? null, groom: saved.media.groom ?? null, song: saved.media.song ?? null, gallery: saved.media.gallery ?? [] } }
          : { draft: emptyDraft, media: emptyMedia },
      });
    })();
  }, [id, router, supabase]);

  if (!order) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" aria-label="Loading" />
      </div>
    );
  }

  return (
    <InviteStudio
      templateSlug={order.templateSlug}
      title={order.templateName}
      subtitle={order.link ? "Change anything you like. Your link stays the same." : "Add your details to get your invitation link."}
      initial={order.saved}
      liveLink={order.link}
      actionLabel={order.link ? "Save changes" : "Get my invitation"}
      onAction={async ({ draft, media }) => {
        const plan = planUploads(media);
        await uploadAll(supabase, id, plan.uploads).catch(() => {
          throw new Error("Your photos could not be uploaded. Check your internet and try again.");
        });
        const res = await fetch(`/api/orders/${id}/invite`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ draft, media: plan.media }),
        });
        const result = await res.json();
        if (!result.success) throw new Error(result.error);
        if (!order.link) router.push(`/order/${id}/complete`);
      }}
    />
  );
}
