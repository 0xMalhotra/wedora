"use client";

import type { TemplateProps } from "../types";

export default function PunyaFramerTemplate(props: TemplateProps) {
  return (
    <div className="w-full min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center sm:py-8">
      {/* 
        This wrapper is full-screen on mobile, and restricted to 390x844 on desktop.
        Using fixed dimensions on sm: to prevent any flex layout shaking.
      */}
      <div className="w-full h-screen sm:w-[390px] sm:h-[844px] sm:relative sm:rounded-[40px] sm:border-[8px] sm:border-[#1A1A1A] sm:shadow-2xl overflow-hidden">
        <iframe
          src="https://punyainvites.framer.website/"
          className="w-full h-full border-0"
          style={{ width: "100%", height: "100%", display: "block" }}
          allow="autoplay; fullscreen"
          title="Punya Framer Design"
        />
      </div>
    </div>
  );
}
