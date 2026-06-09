"use client";

import { useState, useEffect } from "react";
import type { TemplateProps } from "@/templates/types";

export default function OceanBreeze({
  brideName,
  groomName,
  weddingDate,
  venue,
  venueCity,
  events,
}: TemplateProps) {
  const parsedDate = weddingDate ? new Date(weddingDate) : new Date();
  const dateFormatted = parsedDate.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  
  const text = "#1E3A5F";
  const muted = "#5B84B1"; 
  const bg = "#F0F8FF"; 

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif", background: bg, color: text, minHeight: "100vh", overflowX: "hidden" as const }}>
      {/* HERO SECTION */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyItems: "center", flexDirection: "column", padding: "40px 24px", overflow: "hidden" }}>
        <div className="wave-bg" style={{
          position: "absolute", inset: 0,
          backgroundImage: "url('/templates/ocean-breeze/hero-bg.png')",
          backgroundSize: "cover", backgroundPosition: "center", opacity: 0.6, zIndex: 0
        }} />
        
        <div style={{ position: "relative", zIndex: 10, textAlign: "center", marginTop: "15vh", background: "rgba(255,255,255,0.7)", padding: "48px 32px", borderRadius: "100px 100px 0 0", backdropFilter: "blur(10px)" }}>
          <div style={{ fontSize: "12px", letterSpacing: "6px", color: muted, textTransform: "uppercase" as const, marginBottom: "24px" }}>
            Join us by the sea
          </div>
          <h1 style={{ fontSize: "clamp(40px, 10vw, 72px)", fontWeight: 300, color: text, margin: 0 }}>
            {brideName || "Bride"}
          </h1>
          <div style={{ fontSize: "20px", color: muted, margin: "16px 0", fontStyle: "italic" }}>and</div>
          <h1 style={{ fontSize: "clamp(40px, 10vw, 72px)", fontWeight: 300, color: text, margin: 0 }}>
            {groomName || "Groom"}
          </h1>
          
          <div style={{ width: "40px", height: "1px", background: muted, margin: "32px auto" }} />
          
          <div style={{ fontSize: "14px", letterSpacing: "3px", color: text, textTransform: "uppercase" as const }}>
            {dateFormatted}
          </div>
        </div>
      </section>

      {/* CSS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;1,300&display=swap');
        @keyframes float-wave {
          0% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-10px) scale(1.02); }
          100% { transform: translateY(0) scale(1); }
        }
        .wave-bg { animation: float-wave 10s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
