const fs = require('fs');
const path = require('path');

const templates = [
  {
    slug: 'golden-glamour',
    name: 'Golden Glamour',
    fontMain: "'Playfair Display', serif",
    fontSecondary: "'Outfit', sans-serif",
    bg: '#0A0A0A',
    text: '#F5DEB3',
    muted: '#D4AF37',
    subtle: '#333333',
    cssExtra: '.glitter { animation: shimmer 2s infinite; } @keyframes shimmer { 0% { opacity: 0.8; } 50% { opacity: 1; text-shadow: 0 0 10px #D4AF37; } 100% { opacity: 0.8; } }'
  },
  {
    slug: 'vintage-bloom',
    name: 'Vintage Bloom',
    fontMain: "'Cormorant Garamond', serif",
    fontSecondary: "'Cormorant Garamond', serif",
    bg: '#F4ECD8',
    text: '#4A3B32',
    muted: '#8C7A6B',
    subtle: '#D9C8B4',
    cssExtra: '.sepia-overlay { mix-blend-mode: multiply; opacity: 0.8; }'
  },
  {
    slug: 'neon-nights',
    name: 'Neon Nights',
    fontMain: "'Outfit', sans-serif",
    fontSecondary: "'Outfit', sans-serif",
    bg: '#050014',
    text: '#FFFFFF',
    muted: '#FF00FF',
    subtle: '#330033',
    cssExtra: '.neon-text { text-shadow: 0 0 10px #FF00FF, 0 0 20px #FF00FF; }'
  },
  {
    slug: 'lavender-haze',
    name: 'Lavender Haze',
    fontMain: "'Montserrat', sans-serif",
    fontSecondary: "'Outfit', sans-serif",
    bg: '#F5F3F9',
    text: '#4A3B52',
    muted: '#9B7EBD',
    subtle: '#D4CBE5',
    cssExtra: '.float { animation: floating 6s ease-in-out infinite; } @keyframes floating { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }'
  },
  {
    slug: 'rustic-charm',
    name: 'Rustic Charm',
    fontMain: "'Playfair Display', serif",
    fontSecondary: "'Outfit', sans-serif",
    bg: '#FAEDDF',
    text: '#5C4033',
    muted: '#C19A6B',
    subtle: '#E6D2B5',
    cssExtra: '.glow { box-shadow: 0 0 20px rgba(193,154,107,0.4); }'
  },
  {
    slug: 'crimson-silk',
    name: 'Crimson Silk',
    fontMain: "'Cinzel', serif",
    fontSecondary: "'Outfit', sans-serif",
    bg: '#4A0404',
    text: '#F5DEB3',
    muted: '#D4AF37',
    subtle: '#8B0000',
    cssExtra: '.mandala { animation: spin 20s linear infinite; } @keyframes spin { 100% { transform: rotate(360deg); } }'
  },
  {
    slug: 'winter-wonderland',
    name: 'Winter Wonderland',
    fontMain: "'Cormorant Garamond', serif",
    fontSecondary: "'Outfit', sans-serif",
    bg: '#F0F8FF',
    text: '#1E3A5F',
    muted: '#87CEEB',
    subtle: '#B0E0E6',
    cssExtra: '.snow { animation: fall 10s linear infinite; } @keyframes fall { 100% { transform: translateY(100vh); } }'
  }
];

const generateContent = (t) => `"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import type { TemplateProps } from "@/templates/types";

export default function ${t.name.replace(/\s+/g, '')}Template({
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

  const text = "${t.text}";
  const muted = "${t.muted}";
  const subtle = "${t.subtle}";
  const bg = "${t.bg}";

  return (
    <div style={{ fontFamily: "${t.fontMain}", background: bg, color: text, minHeight: "100vh", overflowX: "hidden" }}>
      {/* HERO SECTION */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "url('/templates/${t.slug}/hero-bg.png')",
          backgroundSize: "cover", backgroundPosition: "center", opacity: 0.4, zIndex: 0
        }} />
        
        <div style={{
          position: "relative", zIndex: 10, textAlign: "center", padding: "40px 24px",
          opacity: mounted ? 1 : 0, transform: mounted ? "translateY(0)" : "translateY(20px)",
          transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1)",
          background: "${t.bg === '#0A0A0A' || t.bg === '#050014' || t.bg === '#4A0404' ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.5)'}",
          backdropFilter: "blur(10px)", borderRadius: "20px"
        }}>
          <div style={{ fontSize: "12px", letterSpacing: "6px", color: muted, textTransform: "uppercase", marginBottom: "24px", fontFamily: "${t.fontSecondary}" }}>
            Celebrate With Us
          </div>

          <h1 className="${t.slug === 'neon-nights' ? 'neon-text' : t.slug === 'golden-glamour' ? 'glitter' : ''}" style={{ fontSize: "clamp(48px, 14vw, 96px)", fontWeight: 400, lineHeight: 1, color: text, margin: 0 }}>
            {brideName || "Bride"}
          </h1>
          <div style={{ fontSize: "20px", color: muted, margin: "16px 0", letterSpacing: "4px", fontStyle: "italic" }}>&amp;</div>
          <h1 className="${t.slug === 'neon-nights' ? 'neon-text' : t.slug === 'golden-glamour' ? 'glitter' : ''}" style={{ fontSize: "clamp(48px, 14vw, 96px)", fontWeight: 400, lineHeight: 1, color: text, margin: 0 }}>
            {groomName || "Groom"}
          </h1>

          <div style={{ width: "60px", height: "1px", background: muted, margin: "32px auto" }} />

          <div style={{ fontSize: "14px", letterSpacing: "4px", color: text, textTransform: "uppercase", fontFamily: "${t.fontSecondary}" }}>
            {dateFormatted}
          </div>
          <div style={{ marginTop: "8px", fontSize: "12px", color: muted, fontFamily: "${t.fontSecondary}" }}>
            {venue || "Wedding Venue"}{venueCity ? \` · \${venueCity}\` : ""}
          </div>
        </div>
      </section>

      {/* EVENTS GRID */}
      {events && events.length > 0 && (
        <section style={{ padding: "100px 24px" }}>
          <div style={{ maxWidth: "700px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <div style={{ fontSize: "10px", letterSpacing: "5px", color: muted, textTransform: "uppercase", marginBottom: "12px", fontFamily: "${t.fontSecondary}" }}>Schedule</div>
              <h2 style={{ fontSize: "clamp(28px, 5vw, 36px)", fontWeight: 400, color: text, margin: 0 }}>Wedding Events</h2>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
              {events.map((event, i) => (
                <div key={i} style={{
                  background: subtle,
                  borderRadius: "12px",
                  padding: "28px",
                  border: \`1px solid \${muted}40\`,
                }}>
                  <h3 style={{ fontSize: "20px", fontWeight: 600, color: text, margin: "0 0 12px 0" }}>{event.name}</h3>
                  <div style={{ fontSize: "13px", color: text, lineHeight: 1.8, fontFamily: "${t.fontSecondary}" }}>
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
      <style>{\`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400&family=Montserrat:ital,wght@0,300;0,400;1,300&family=Outfit:wght@300;400;500&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap');
        ${t.cssExtra}
      \`}</style>
    </div>
  );
}`;

templates.forEach(t => {
  const dir = path.join(__dirname, '..', 'src', 'templates', t.slug);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(path.join(dir, 'index.tsx'), generateContent(t));
});
