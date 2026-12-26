"use client";

import { use, Suspense, lazy, useEffect, useState } from "react";
import { notFound } from "next/navigation";
import { getTemplateBySlug } from "@/templates/registry";
import type { TemplateProps } from "@/templates/types";
import { demoInvite } from "@/templates/demo";

// Lazy-load templates
const templateComponents: Record<string, React.LazyExoticComponent<React.ComponentType<TemplateProps>>> = {
  "royal-udaivilas": lazy(() => import("@/templates/royal-udaivilas")),
  "floral-luxury": lazy(() => import("@/templates/floral-luxury")),
  "modern-minimal": lazy(() => import("@/templates/modern-minimal")),
  "royal-mandala": lazy(() => import("@/templates/royal-mandala")),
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
      <TemplateComponent {...previewData} />
    </Suspense>
  );
}
