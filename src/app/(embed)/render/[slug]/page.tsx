"use client";

import { use, Suspense, lazy, useEffect, useState } from "react";
import { notFound } from "next/navigation";
import { getTemplateBySlug } from "@/templates/registry";
import type { TemplateProps, WeddingEvent } from "@/templates/types";
import EnvelopeWrapper from "@/components/shared/EnvelopeWrapper";
import GlobalAnimationsWrapper from "@/components/shared/animations/GlobalAnimationsWrapper";

// Lazy-load templates
const templateComponents: Record<string, React.LazyExoticComponent<React.ComponentType<TemplateProps>>> = {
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

const defaultEvents: WeddingEvent[] = [
  { name: "Mehendi", date: "2026-02-13", time: "4:00 PM", venue: "Poolside Lawns", dresscode: "Traditional" },
  { name: "Sangeet", date: "2026-02-13", time: "8:00 PM", venue: "Grand Ballroom", dresscode: "Cocktail" },
  { name: "Wedding", date: "2026-02-14", time: "6:00 PM", venue: "Main Terrace", dresscode: "Royal Traditional" },
  { name: "Reception", date: "2026-02-15", time: "7:00 PM", venue: "Chandni Hall", dresscode: "Black Tie" },
];

const defaultPreviewData: TemplateProps = {
  brideName: "Priya",
  groomName: "Ashish",
  weddingDate: "2026-02-14",
  venue: "The Grand Palace",
  venueCity: "Udaipur, Rajasthan",
  brideParentsNames: "Mr. & Mrs. Sharma",
  groomParentsNames: "Mr. & Mrs. Rathore",
  events: defaultEvents,
  photos: [],
  isPreview: true,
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

  const [previewData, setPreviewData] = useState<TemplateProps>(defaultPreviewData);

  // Listen for messages from parent window to update preview data
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === "UPDATE_PREVIEW") {
        setPreviewData((prev) => ({ ...prev, ...event.data.payload }));
      }
    };
    window.addEventListener("message", handleMessage);

    // Tell parent we're ready
    window.parent.postMessage({ type: "RENDER_READY" }, "*");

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
      <EnvelopeWrapper slug={slug}>
        <GlobalAnimationsWrapper slug={slug}>
          <TemplateComponent {...previewData} />
        </GlobalAnimationsWrapper>
      </EnvelopeWrapper>
    </Suspense>
  );
}
