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
      
      // We MUST fit the entire 390x844 iframe within the user's screen.
      // If we only scale by width, the bottom of the iframe gets cut off on shorter phones.
      // So we must scale by BOTH width and height, and take the minimum.
      
      const safePaddingX = isMobile ? 0 : 40;
      const safePaddingY = isMobile ? 0 : 80;
      
      const maxWidth = screenWidth - safePaddingX;
      const maxHeight = screenHeight - safePaddingY;
      
      const scaleX = maxWidth / FRAMER_WIDTH;
      const scaleY = maxHeight / FRAMER_HEIGHT;
      
      // "do it a little bit more" -> ensure we strictly scale to fit both dimensions
      // If it's still slightly cut off on mobile due to browser UI, we multiply by 0.98 to be safe
      let finalScale = Math.min(scaleX, scaleY);
      
      if (isMobile) {
        finalScale = finalScale * 0.98; // Extra buffer for mobile Safari address bars
      } else {
        finalScale = Math.min(finalScale, 1); // Never scale above 100% on desktop
      }
      
      setScale(finalScale);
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
          // Check typeof window to prevent SSR crashes!
          borderRadius: scale < 1 && typeof window !== 'undefined' && window.innerWidth >= 640 ? "40px" : "0px",
          border: scale < 1 && typeof window !== 'undefined' && window.innerWidth >= 640 ? "8px solid #1A1A1A" : "none",
          boxShadow: scale < 1 && typeof window !== 'undefined' && window.innerWidth >= 640 ? "0 0 50px rgba(0,0,0,0.5)" : "none",
          overflow: "hidden",
          marginTop: typeof window !== 'undefined' && window.innerWidth < 640 ? "0" : "auto",
          marginBottom: typeof window !== 'undefined' && window.innerWidth < 640 ? "0" : "auto",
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
