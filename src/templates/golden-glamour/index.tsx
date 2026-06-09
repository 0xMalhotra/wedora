"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import type { TemplateProps } from "@/templates/types";

export default function GoldenGlamourTemplate({
  brideName,
  groomName,
  weddingDate,
  venue,
  venueCity,
  googleMapsLink,
  events,
}: TemplateProps) {
  const parsedDate = weddingDate ? new Date(weddingDate) : new Date();
  const dateFormatted = parsedDate.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const text = "#F5DEB3";
  const muted = "#D4AF37";
  const subtle = "#333333";
  const bg = "#0A0A0A";

  return (
    <div style={{ fontFamily: "'Playfair Display', serif", background: bg, color: text, minHeight: "100vh", overflowX: "hidden" }}>
      {/* HERO SECTION */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "url('/templates/golden-glamour/hero-bg.png')",
          backgroundSize: "cover", backgroundPosition: "center", opacity: 0.4, zIndex: 0
        }} />
        
        <div style={{
          position: "relative", zIndex: 10, textAlign: "center", padding: "40px 24px",
          opacity: mounted ? 1 : 0, transform: mounted ? "translateY(0)" : "translateY(20px)",
          transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1)",
          background: "rgba(0,0,0,0.5)",
          backdropFilter: "blur(10px)", borderRadius: "20px"
        }}>
          <div style={{ fontSize: "12px", letterSpacing: "6px", color: muted, textTransform: "uppercase", marginBottom: "24px", fontFamily: "'Outfit', sans-serif" }}>
            Celebrate With Us
          </div>

          <h1 className="glitter" style={{ fontSize: "clamp(48px, 14vw, 96px)", fontWeight: 400, lineHeight: 1, color: text, margin: 0 }}>
            {brideName || "Bride"}
          </h1>
          <div style={{ fontSize: "20px", color: muted, margin: "16px 0", letterSpacing: "4px", fontStyle: "italic" }}>&amp;</div>
          <h1 className="glitter" style={{ fontSize: "clamp(48px, 14vw, 96px)", fontWeight: 400, lineHeight: 1, color: text, margin: 0 }}>
            {groomName || "Groom"}
          </h1>

          <div style={{ width: "60px", height: "1px", background: muted, margin: "32px auto" }} />

          <div style={{ fontSize: "14px", letterSpacing: "4px", color: text, textTransform: "uppercase", fontFamily: "'Outfit', sans-serif" }}>
            {dateFormatted}
          </div>
          <div style={{ marginTop: "8px", fontSize: "12px", color: muted, fontFamily: "'Outfit', sans-serif" }}>
            {venue || "Wedding Venue"}{venueCity ? ` · ${venueCity}` : ""}
          </div>
        </div>
      </section>

      {/* EVENTS GRID */}
      {events && events.length > 0 && (
        <section style={{ padding: "100px 24px" }}>
          <div style={{ maxWidth: "700px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <div style={{ fontSize: "10px", letterSpacing: "5px", color: muted, textTransform: "uppercase", marginBottom: "12px", fontFamily: "'Outfit', sans-serif" }}>Schedule</div>
              <h2 style={{ fontSize: "clamp(28px, 5vw, 36px)", fontWeight: 400, color: text, margin: 0 }}>Wedding Events</h2>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
              {events.map((event, i) => (
                <div key={i} style={{
                  background: subtle,
                  borderRadius: "12px",
                  padding: "28px",
                  border: `1px solid ${muted}40`,
                }}>
                  <h3 style={{ fontSize: "20px", fontWeight: 600, color: text, margin: "0 0 12px 0" }}>{event.name}</h3>
                  <div style={{ fontSize: "13px", color: text, lineHeight: 1.8, fontFamily: "'Outfit', sans-serif" }}>
                    {event.date && <div>{new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</div>}
                    {event.time && <div>{event.time}</div>}
                    {event.venue && <div>{event.venue}</div>}
                    {event.dresscode && <div style={{marginTop: "8px", color: muted, fontStyle: "italic"}}>Dress Code: {event.dresscode}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CSS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400&family=Montserrat:ital,wght@0,300;0,400;1,300&family=Outfit:wght@300;400;500&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap');
        .glitter { animation: shimmer 2s infinite; } @keyframes shimmer { 0% { opacity: 0.8; } 50% { opacity: 1; text-shadow: 0 0 10px #D4AF37; } 100% { opacity: 0.8; } }
      `}</style>
    </div>
  );
}