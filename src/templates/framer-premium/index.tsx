"use client";

import type { TemplateProps } from "../types";

export default function FramerPremiumTemplate(props: TemplateProps) {
  // Build the proxy URL with bride/groom names as query params
  // so the proxy can replace the hardcoded names in the Framer HTML
  const params = new URLSearchParams();
  if (props.brideName) params.set("bride", props.brideName);
  if (props.groomName) params.set("groom", props.groomName);
  const queryString = params.toString();
  const iframeSrc = `/api/proxy/framer${queryString ? `?${queryString}` : ""}`;

  return (
    <div className="w-full h-full min-h-screen relative overflow-hidden bg-black">
      <iframe
        src={iframeSrc}
        className="w-full h-full border-0 absolute inset-0"
        allow="autoplay; fullscreen"
        title="Premium Framer Design"
      />
    </div>
  );
}
