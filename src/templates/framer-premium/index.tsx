"use client";

import { motion } from "framer-motion";
import type { TemplateProps } from "../types";

export default function FramerPremiumTemplate(props: TemplateProps) {
  // Since this is a direct Framer embed, we cannot inject the live props
  // (brideName, groomName) directly into the Framer DOM securely without breaking hydration.
  // It acts as a static showcase of the premium design.
  
  return (
    <div className="w-full h-full min-h-screen relative overflow-hidden bg-black">
      <motion.iframe
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        src="/api/proxy/framer"
        className="w-full h-full border-0 absolute inset-0"
        allow="autoplay; fullscreen"
        title="Premium Framer Design"
      />
    </div>
  );
}
