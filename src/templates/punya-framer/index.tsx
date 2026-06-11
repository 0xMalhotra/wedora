"use client";

import { useEffect, useState, useRef } from "react";
import type { TemplateProps } from "../types";

export default function PunyaFramerTemplate(props: TemplateProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  // Framer phone designs are strictly 390x844. 
  // If we change the iframe width/height to anything else, the layout breaks 
  // because iframes ignore internal <meta viewport> tags.
  // The solution is to ALWAYS render the iframe at 390x844, and CSS-scale it to fit the screen.
  const FRAMER_WIDTH = 390;
  const FRAMER_HEIGHT = 844;

  useEffect(() => {
    const handleResize = () => {
      if (!containerRef.current) return;
      
      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;
      
      // Calculate scale to fit width (with some padding on desktop, full width on mobile)
      const isMobile = screenWidth < 640;
      const maxWidth = isMobile ? screenWidth : Math.min(screenWidth - 40, FRAMER_WIDTH);
      const maxHeight = isMobile ? screenHeight : Math.min(screenHeight - 80, FRAMER_HEIGHT);
      
      const scaleX = maxWidth / FRAMER_WIDTH;
      const scaleY = maxHeight / FRAMER_HEIGHT;
      
      // Use the smallest scale to ensure it fits entirely on screen without cutting off
      // If it's mobile, we mainly care about fitting the width and letting it be full height visually
      if (isMobile) {
        setScale(scaleX);
      } else {
        setScale(Math.min(scaleX, scaleY, 1)); // Never scale up beyond 1 on desktop
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="w-full min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-start sm:justify-center overflow-hidden relative"
    >
      <div 
        className="relative origin-top transition-transform duration-75"
        style={{
          width: `${FRAMER_WIDTH}px`,
          height: `${FRAMER_HEIGHT}px`,
          transform: `scale(${scale})`,
          // On desktop, add the phone bezel. On mobile, no bezel.
          borderRadius: scale < 1 && window.innerWidth >= 640 ? "40px" : "0px",
          border: scale < 1 && window.innerWidth >= 640 ? "8px solid #1A1A1A" : "none",
          boxShadow: scale < 1 && window.innerWidth >= 640 ? "0 0 50px rgba(0,0,0,0.5)" : "none",
          overflow: "hidden",
          marginTop: window.innerWidth < 640 ? "0" : "auto",
          marginBottom: window.innerWidth < 640 ? "0" : "auto",
        }}
      >
        <iframe
          src="https://punyainvites.framer.website/"
          className="w-full h-full border-0 block bg-transparent"
          allow="autoplay; fullscreen"
          title="Punya Framer Design"
        />
      </div>
    </div>
  );
}
