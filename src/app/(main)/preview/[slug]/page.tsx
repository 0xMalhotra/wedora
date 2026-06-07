"use client";

import { use, useState, useCallback, useEffect, useRef } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getTemplateBySlug } from "@/templates/registry";
import { formatPrice } from "@/lib/utils";
import type { TemplateProps, WeddingEvent } from "@/templates/types";
import { ShoppingBag, ChevronDown, ChevronUp, Smartphone, Monitor } from "lucide-react";

const defaultEvents: WeddingEvent[] = [
  { name: "Mehendi", date: "2026-02-13", time: "4:00 PM", venue: "Poolside Lawns", dresscode: "Traditional" },
  { name: "Sangeet", date: "2026-02-13", time: "8:00 PM", venue: "Grand Ballroom", dresscode: "Cocktail" },
  { name: "Wedding", date: "2026-02-14", time: "6:00 PM", venue: "Main Terrace", dresscode: "Royal Traditional" },
  { name: "Reception", date: "2026-02-15", time: "7:00 PM", venue: "Chandni Hall", dresscode: "Black Tie" },
];

export default function PreviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const template = getTemplateBySlug(slug);

  if (!template) {
    notFound();
  }

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [controlsOpen, setControlsOpen] = useState(true);
  const [viewMode, setViewMode] = useState<"mobile" | "desktop">("mobile");
  const [iframeReady, setIframeReady] = useState(false);

  // ─── Live Preview State ───
  const [previewData, setPreviewData] = useState<TemplateProps>({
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
  });

  // Listen for iframe ready
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === "RENDER_READY") {
        setIframeReady(true);
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  // Send preview data to iframe whenever it changes
  useEffect(() => {
    if (iframeReady && iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        { type: "UPDATE_PREVIEW", payload: previewData },
        "*"
      );
    }
  }, [previewData, iframeReady]);

  const updateField = useCallback((field: keyof TemplateProps, value: string) => {
    setPreviewData((prev) => ({ ...prev, [field]: value }));
  }, []);

  return (
    <div className="min-h-screen bg-cream/30 flex flex-col lg:flex-row">
      {/* ─── Controls Panel ─── */}
      <div className={`lg:w-[380px] lg:min-h-screen bg-warm-white border-b lg:border-b-0 lg:border-r border-gold/10 flex-shrink-0 ${controlsOpen ? "" : "lg:w-auto"}`}>
        {/* Header */}
        <div className="sticky top-16 md:top-20 z-30 bg-warm-white border-b border-gold/10 p-4 flex items-center justify-between">
          <div>
            <h1 className="font-heading text-lg font-semibold text-charcoal">{template.name}</h1>
            <p className="text-warm-gray text-xs">Live Preview — Type to see changes</p>
          </div>
          <button
            onClick={() => setControlsOpen(!controlsOpen)}
            className="lg:hidden p-2 rounded-lg border border-gold/20 text-warm-gray hover:text-gold transition-colors"
          >
            {controlsOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>

        {/* Form */}
        {controlsOpen && (
          <div className="p-5 space-y-5 overflow-y-auto max-h-[50vh] lg:max-h-[calc(100vh-180px)]">
            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1.5 tracking-wide uppercase">
                Bride Name
              </label>
              <input
                type="text"
                value={previewData.brideName}
                onChange={(e) => updateField("brideName", e.target.value)}
                className="w-full input-luxury px-4 py-3 rounded-xl text-sm text-charcoal"
                placeholder="Enter bride's name"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1.5 tracking-wide uppercase">
                Groom Name
              </label>
              <input
                type="text"
                value={previewData.groomName}
                onChange={(e) => updateField("groomName", e.target.value)}
                className="w-full input-luxury px-4 py-3 rounded-xl text-sm text-charcoal"
                placeholder="Enter groom's name"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1.5 tracking-wide uppercase">
                Wedding Date
              </label>
              <input
                type="date"
                value={previewData.weddingDate}
                onChange={(e) => updateField("weddingDate", e.target.value)}
                className="w-full input-luxury px-4 py-3 rounded-xl text-sm text-charcoal"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1.5 tracking-wide uppercase">
                Venue
              </label>
              <input
                type="text"
                value={previewData.venue}
                onChange={(e) => updateField("venue", e.target.value)}
                className="w-full input-luxury px-4 py-3 rounded-xl text-sm text-charcoal"
                placeholder="Enter venue name"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1.5 tracking-wide uppercase">
                City
              </label>
              <input
                type="text"
                value={previewData.venueCity || ""}
                onChange={(e) => updateField("venueCity", e.target.value)}
                className="w-full input-luxury px-4 py-3 rounded-xl text-sm text-charcoal"
                placeholder="City, State"
              />
            </div>

            {/* Hint */}
            <div className="bg-gold/5 border border-gold/15 rounded-xl p-4">
              <p className="text-xs text-warm-gray leading-relaxed">
                💡 <strong className="text-charcoal">Try typing your names!</strong> The invitation preview updates instantly as you type. This is exactly how your invitation will look.
              </p>
            </div>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="sticky bottom-0 bg-warm-white border-t border-gold/10 p-4">
          <Link
            href={`/checkout/${slug}`}
            className="btn-gold w-full py-3.5 rounded-full text-xs font-semibold tracking-widest uppercase flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" />
            Order — {formatPrice(template.price)}
          </Link>
        </div>
      </div>

      {/* ─── Preview Area ─── */}
      <div className="flex-1 flex flex-col">
        {/* View mode toggle */}
        <div className="sticky top-16 md:top-20 z-20 bg-cream/80 backdrop-blur-sm border-b border-gold/10 px-4 py-3 flex items-center justify-center gap-2">
          <button
            onClick={() => setViewMode("mobile")}
            className={`p-2 rounded-lg transition-colors ${viewMode === "mobile" ? "bg-gold text-charcoal" : "text-warm-gray hover:bg-gold/10"}`}
            title="Mobile view"
          >
            <Smartphone size={16} />
          </button>
          <button
            onClick={() => setViewMode("desktop")}
            className={`p-2 rounded-lg transition-colors ${viewMode === "desktop" ? "bg-gold text-charcoal" : "text-warm-gray hover:bg-gold/10"}`}
            title="Desktop view"
          >
            <Monitor size={16} />
          </button>
        </div>

        {/* Template renderer — iframe approach */}
        <div className="flex-1 flex items-center justify-center p-4 md:p-8 bg-neutral-100/50">
          <iframe
            ref={iframeRef}
            src={`/render/${slug}`}
            className={`bg-white transition-all duration-500 border-0 ${
              viewMode === "mobile"
                ? "w-[375px] h-[812px] rounded-[2rem] shadow-2xl"
                : "w-full max-w-[1200px] h-[calc(100vh-160px)] rounded-xl shadow-lg"
            }`}
            style={{
              border: viewMode === "mobile" ? "8px solid rgba(50,40,30,0.15)" : "none",
            }}
            title={`${template.name} preview`}
            allow="autoplay"
          />
        </div>
      </div>
    </div>
  );
}
