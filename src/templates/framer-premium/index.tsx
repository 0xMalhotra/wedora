"use client";

import type { TemplateProps } from "../types";

export default function FramerPremiumTemplate(props: TemplateProps) {
  // Since this is a direct Framer embed, we cannot inject the live props
  // (brideName, groomName) directly into the Framer DOM securely without breaking hydration.
  // It acts as a static showcase of the premium design.
  
  return (
    <div className="w-full h-full min-h-screen relative overflow-hidden bg-black">
      <iframe
        src="/api/proxy/framer"
        className="w-full h-full border-0 absolute inset-0"
        allow="autoplay; fullscreen"
        title="Premium Framer Design"
      />
    </div>
  );
}
