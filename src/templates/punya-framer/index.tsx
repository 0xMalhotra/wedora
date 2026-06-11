"use client";

import { useEffect, useState, useRef } from "react";
import type { TemplateProps } from "../types";

export default function PunyaFramerTemplate(props: TemplateProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scrollbarWidth, setScrollbarWidth] = useState(0);

  // Framer phone designs are strictly 390x844. 
  // If we change the iframe width/height to anything else, the layout breaks 
  // because iframes ignore internal <meta viewport> tags.
  // The solution is to ALWAYS render the iframe at 390x844, and CSS-scale it to fit the screen.
  const FRAMER_WIDTH = 390;
  const FRAMER_HEIGHT = 844;

  useEffect(() => {
    setMounted(true);
    
    const handleResize = () => {
      if (!containerRef.current) return;
      
      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;
      
      const mobileCheck = screenWidth < 640;
      setIsMobile(mobileCheck);
      
      // We MUST fit the entire 390x844 iframe within the user's screen.
      // If we only scale by width, the bottom of the iframe gets cut off on shorter phones.
      // So we must scale by BOTH width and height, and take the minimum.
      
      const safePaddingX = mobileCheck ? 0 : 40;
      const safePaddingY = mobileCheck ? 0 : 80;
      
      const maxWidth = screenWidth - safePaddingX;
      const maxHeight = screenHeight - safePaddingY;
      
      const scaleX = maxWidth / FRAMER_WIDTH;
      const scaleY = maxHeight / FRAMER_HEIGHT;
      
      // "do it a little bit more" -> ensure we strictly scale to fit both dimensions
      // If it's still slightly cut off on mobile due to browser UI, we multiply by 0.98 to be safe
      let finalScale = Math.min(scaleX, scaleY);
      
      if (mobileCheck) {
        finalScale = finalScale * 0.98; // Extra buffer for mobile Safari address bars
      } else {
        finalScale = Math.min(finalScale, 0.85); // Decreased max scale on desktop to make it look slimmer
      }
      
      setScale(finalScale);
    };

    // Calculate OS scrollbar width to fix Windows Chrome layout issues
    const calculateScrollbarWidth = () => {
      const outer = document.createElement("div");
      outer.style.visibility = "hidden";
      outer.style.overflow = "scroll";
      document.body.appendChild(outer);
      const inner = document.createElement("div");
      outer.appendChild(inner);
      const sw = outer.offsetWidth - inner.offsetWidth;
      outer.parentNode?.removeChild(outer);
      setScrollbarWidth(sw);
    };

    calculateScrollbarWidth();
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
          // Only apply scale and styles after mount to prevent SSR mismatch
          boxSizing: "content-box",
          transform: mounted ? `scale(${scale})` : "scale(1)",
          borderRadius: mounted && !isMobile ? "40px" : "0px",
          border: mounted && !isMobile ? "8px solid #1A1A1A" : "none",
          boxShadow: mounted && !isMobile ? "0 0 50px rgba(0,0,0,0.5)" : "none",
          overflow: "hidden",
          marginTop: mounted && isMobile ? "0" : "auto",
          marginBottom: mounted && isMobile ? "0" : "auto",
        }}
      >
        <iframe
          src="https://punyainvites.framer.website/"
          className="h-full border-0 block bg-transparent"
          style={{
            width: mounted ? `calc(100% + ${scrollbarWidth}px)` : "100%",
            maxWidth: "none"
          }}
          allow="autoplay; fullscreen"
          title="Punya Framer Design"
        />
      </div>
    </div>
  );
}
