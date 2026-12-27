"use client";

import { use, Suspense, lazy, useEffect, useState } from "react";
import { notFound } from "next/navigation";
import { getTemplateBySlug } from "@/templates/registry";
import type { TemplateProps } from "@/templates/types";
import { demoInvite } from "@/templates/demo";
import InviteExtras from "@/templates/shared/InviteExtras";
import EnvelopeWrapper from "@/components/shared/EnvelopeWrapper";
import GlobalAnimationsWrapper from "@/components/shared/animations/GlobalAnimationsWrapper";

// Lazy-load templates
const templateComponents: Record<string, React.LazyExoticComponent<React.ComponentType<TemplateProps>>> = {
  "radha-krishna": lazy(() => import("@/templates/radha-krishna")),
  "saat-phere": lazy(() => import("@/templates/saat-phere")),
  "shaadi-highway": lazy(() => import("@/templates/shaadi-highway")),
  "royal-udaivilas": lazy(() => import("@/templates/royal-udaivilas")),
  "floral-luxury": lazy(() => import("@/templates/floral-luxury")),
  "modern-minimal": lazy(() => import("@/templates/modern-minimal")),
  "royal-mandala": lazy(() => import("@/templates/royal-mandala")),
  "framer-premium": lazy(() => import("@/templates/framer-premium")),
  "punya-framer": lazy(() => import("@/templates/punya-framer")),
  "blush-garden": lazy(() => import("@/templates/blush-garden")),
  "midnight-palace": lazy(() => import("@/templates/midnight-palace")),
  "ethereal-ivory": lazy(() => import("@/templates/ethereal-ivory")),
  "desert-terracotta": lazy(() => import("@/templates/desert-terracotta")),
  "emerald-forest": lazy(() => import("@/templates/emerald-forest")),
  "ocean-breeze": lazy(() => import("@/templates/ocean-breeze")),
  "golden-glamour": lazy(() => import("@/templates/golden-glamour")),
  "vintage-bloom": lazy(() => import("@/templates/vintage-bloom")),
  "neon-nights": lazy(() => import("@/templates/neon-nights")),
  "lavender-haze": lazy(() => import("@/templates/lavender-haze")),
  "rustic-charm": lazy(() => import("@/templates/rustic-charm")),
  "crimson-silk": lazy(() => import("@/templates/crimson-silk")),
  "winter-wonderland": lazy(() => import("@/templates/winter-wonderland")),
};

export default function TemplateRenderPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const template = getTemplateBySlug(slug);

  if (!template) {
    notFound();
  }

  const TemplateComponent = templateComponents[slug];
  if (!TemplateComponent) {
    notFound();
  }

  const [previewData, setPreviewData] = useState<TemplateProps>(demoInvite);
  const [editing, setEditing] = useState(false);

  // Listen for messages from parent window to update preview data
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin === window.location.origin && event.data?.type === "UPDATE_PREVIEW") {
        setPreviewData(event.data.payload);
        setEditing(true);
      }
    };
    window.addEventListener("message", handleMessage);

    // Tell parent we're ready
    window.parent.postMessage({ type: "RENDER_READY" }, window.location.origin);

    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-screen bg-[#1a0508]">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-amber-500/30 border-t-amber-500 rounded-full animate-spin mx-auto mb-3" />
            <p className="text-amber-100/50 text-sm">Loading preview...</p>
          </div>
        </div>
      }
    >
      <EnvelopeWrapper slug={slug} startOpen={editing}>
        <GlobalAnimationsWrapper slug={slug}>
          <TemplateComponent {...previewData} />
          <InviteExtras slug={slug} invite={previewData} />
        </GlobalAnimationsWrapper>
      </EnvelopeWrapper>
    </Suspense>
  );
}
