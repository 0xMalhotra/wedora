"use client";

import type { TemplateProps } from "../types";

export default function FramerPremiumTemplate(props: TemplateProps) {
  // Since this is a direct Framer embed, we cannot inject the live props
  // (brideName, groomName) directly into the Framer DOM securely without breaking hydration.
  // It acts as a static showcase of the premium design.
  
  return (
    <div className="w-full min-h-screen relative overflow-hidden bg-[#0A0A0A] flex justify-center items-center">
      {/* 
        This Framer site is exclusively made for phone view (390px). 
        On mobile, it takes full width. On desktop, it is constrained to a phone-like aspect ratio 
        and centered on the screen.
      */}
      <div className="w-full h-[100dvh] sm:w-[390px] sm:h-[844px] sm:max-h-[90vh] sm:rounded-[40px] sm:border-[8px] sm:border-[#1A1A1A] sm:shadow-2xl sm:overflow-hidden relative bg-black transition-all">
        <iframe
          src="https://punyainvites.framer.website/"
          className="w-full h-full border-0 absolute inset-0"
          allow="autoplay; fullscreen"
          title="Premium Framer Design"
        />
      </div>
    </div>
  );
}
