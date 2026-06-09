"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import type { TemplateProps } from "@/templates/types";

export default function DesertTerracotta({
  brideName,
  groomName,
  weddingDate,
  venue,
  venueCity,
  googleMapsLink,
  brideParentsNames,
  groomParentsNames,
  events,
}: TemplateProps) {
  const parsedDate = weddingDate ? new Date(weddingDate) : new Date();
  const dateFormatted = parsedDate.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const text = "#5C4033";
  const muted = "#8B5A2B";
  const bg = "#FDFBF7";

  return (
    <div style={{ fontFamily: "'Playfair Display', serif", background: bg, color: text, minHeight: "100vh", overflowX: "hidden" as const }}>
      {/* HERO SECTION */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyItems: "center", flexDirection: "column", padding: "40px 24px", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "url('/templates/desert-terracotta/hero-bg.png')",
          backgroundSize: "cover", backgroundPosition: "center", opacity: 0.15, zIndex: 0
        }} />
        <div className="sunbeam" style={{ position: "absolute", top: "-20%", left: "-10%", width: "150%", height: "150%", background: "radial-gradient(circle, rgba(210,180,140,0.4) 0%, transparent 60%)", zIndex: 0 }} />
        
        <div style={{ position: "relative", zIndex: 10, textAlign: "center", marginTop: "15vh" }}>
          <div style={{ fontSize: "14px", letterSpacing: "4px", color: muted, textTransform: "uppercase" as const, marginBottom: "24px" }}>
            We invite you to celebrate
          </div>
          <h1 style={{ fontSize: "clamp(48px, 12vw, 84px)", fontWeight: 400, color: text, margin: 0, fontStyle: "italic" }}>
            {brideName || "Bride"}
          </h1>
          <div style={{ fontSize: "24px", color: muted, margin: "16px 0", fontStyle: "italic" }}>&</div>
          <h1 style={{ fontSize: "clamp(48px, 12vw, 84px)", fontWeight: 400, color: text, margin: 0, fontStyle: "italic" }}>
            {groomName || "Groom"}
          </h1>
          
          <div style={{ width: "2px", height: "60px", background: muted, margin: "40px auto" }} />
          
          <div style={{ fontSize: "18px", letterSpacing: "2px", color: text, textTransform: "uppercase" as const }}>
            {dateFormatted}
          </div>
        </div>
      </section>

      {/* CSS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap');
        @keyframes rotate-sunbeam {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .sunbeam { animation: rotate-sunbeam 60s linear infinite; }
      `}</style>
    </div>
  );
}
