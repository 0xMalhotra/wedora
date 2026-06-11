"use client";

import type { TemplateProps } from "../types";

export default function PunyaFramerTemplate(props: TemplateProps) {
  return (
    <div className="w-full min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center sm:py-12">
      {/* 
        Outer wrapper for the phone bezel.
        The inner iframe MUST be exactly 390px wide to prevent Framer's absolute layouts from breaking.
        390px + 16px (border) = 406px total width.
      */}
      <div className="w-full sm:w-[406px] sm:h-[860px] sm:rounded-[48px] sm:border-[8px] sm:border-[#1A1A1A] sm:shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden relative bg-white flex-shrink-0">
        <iframe
          src="https://punyainvites.framer.website/"
          className="w-full h-[100dvh] sm:w-[390px] sm:h-[844px] border-0 block"
          style={{ 
            // Force exactly 390px width to match Framer's phone breakpoint exactly
            maxWidth: "100%", 
          }}
          allow="autoplay; fullscreen"
          title="Punya Framer Design"
        />
      </div>
    </div>
  );
}
