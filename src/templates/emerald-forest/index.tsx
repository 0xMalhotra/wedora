"use client";

import { useState, useEffect } from "react";
import type { TemplateProps } from "@/templates/types";

export default function EmeraldForest({
  brideName,
  groomName,
  weddingDate,
  venue,
  venueCity,
  events,
}: TemplateProps) {
  const parsedDate = weddingDate ? new Date(weddingDate) : new Date();
  const dateFormatted = parsedDate.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  
  const text = "#F4F1EA";
  const muted = "#D4AF37"; // Gold
  const bg = "#0B2B1B"; // Dark emerald

  return (
    <div style={{ fontFamily: "'Cinzel', serif", background: bg, color: text, minHeight: "100vh", overflowX: "hidden" as const }}>
      {/* HERO SECTION */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyItems: "center", flexDirection: "column", padding: "40px 24px", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "url('/templates/emerald-forest/hero-bg.png')",
          backgroundSize: "cover", backgroundPosition: "center", opacity: 0.4, zIndex: 0
        }} />
        
        {/* Fireflies */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="firefly" style={{
            left: \`\${Math.random() * 100}%\`,
            top: \`\${Math.random() * 100}%\`,
            animationDelay: \`\${Math.random() * 5}s\`,
            animationDuration: \`\${5 + Math.random() * 5}s\`
          }} />
        ))}
        
        <div style={{ position: "relative", zIndex: 10, textAlign: "center", marginTop: "15vh" }}>
          <div style={{ width: "60px", height: "1px", background: muted, margin: "0 auto 24px" }} />
          <h1 style={{ fontSize: "clamp(48px, 12vw, 84px)", fontWeight: 400, color: muted, margin: 0, textShadow: "0 2px 10px rgba(0,0,0,0.5)" }}>
            {brideName || "Bride"}
          </h1>
          <div style={{ fontSize: "20px", color: text, margin: "24px 0", letterSpacing: "4px" }}>AND</div>
          <h1 style={{ fontSize: "clamp(48px, 12vw, 84px)", fontWeight: 400, color: muted, margin: 0, textShadow: "0 2px 10px rgba(0,0,0,0.5)" }}>
            {groomName || "Groom"}
          </h1>
          <div style={{ width: "60px", height: "1px", background: muted, margin: "32px auto 24px" }} />
          
          <div style={{ fontSize: "16px", letterSpacing: "4px", color: text, textTransform: "uppercase" as const }}>
            {dateFormatted}
          </div>
        </div>
      </section>

      {/* CSS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600&display=swap');
        .firefly {
          position: absolute;
          width: 4px; height: 4px;
          background: #D4AF37;
          border-radius: 50%;
          box-shadow: 0 0 10px 2px rgba(212, 175, 55, 0.8);
          animation: float-firefly 5s ease-in-out infinite alternate;
          z-index: 1;
        }
        @keyframes float-firefly {
          0% { transform: translate(0, 0) scale(1); opacity: 0.2; }
          100% { transform: translate(20px, -30px) scale(1.5); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
