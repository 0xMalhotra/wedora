"use client";

import { useEffect, useState } from "react";
import type { TemplateProps } from "@/templates/types";

// ═══════════════════════════════════════════════════════════
// Floral Elegance — Soft Romantic Wedding Invitation
// Pastel pink, blush, sage palette with watercolor aesthetics
// ═══════════════════════════════════════════════════════════

export default function FloralLuxuryTemplate({
  brideName,
  groomName,
  weddingDate,
  venue,
  venueCity,
  events,
  brideParentsNames,
  groomParentsNames,
  isPreview,
}: TemplateProps) {
  const parsedDate = weddingDate ? new Date(weddingDate) : new Date();
  const dateFormatted = parsedDate.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  const dayNumber = parsedDate.getDate().toString().padStart(2, "0");
  const monthName = parsedDate.toLocaleDateString("en-IN", { month: "long" }).toUpperCase();

  return (
    <div style={rootStyles}>
      {/* ─── Hero ─── */}
      <section style={heroStyles}>
        <div style={floralCornerTL} />
        <div style={floralCornerBR} />

        <div style={heroContentStyles}>
          <span style={labelStyles}>Together with their families</span>
          <h1 style={brideNameStyles}>{brideName || "Bride"}</h1>
          <span style={andStyles}>&</span>
          <h1 style={groomNameStyles}>{groomName || "Groom"}</h1>
          <div style={heroLineStyles} />
          <span style={dateLabelStyles}>
            {monthName} {dayNumber}, {parsedDate.getFullYear()}
          </span>
          <span style={venueTextStyles}>{venue || "Wedding Venue"}{venueCity ? ` · ${venueCity}` : ""}</span>
        </div>
      </section>

      {/* ─── Invitation ─── */}
      <section style={invitationStyles}>
        <div style={sectionInnerStyles}>
          <FloralDivider />
          <p style={inviteSubStyles}>{groomParentsNames || "The Families"}</p>
          <p style={inviteCopyStyles}>request the honour of your presence at the marriage of their beloved</p>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
            <span style={highlightNameStyles}>{brideName || "Bride"}</span>
            <span style={{ ...andStyles, fontSize: "20px" }}>to</span>
            <span style={highlightNameStyles}>{groomName || "Groom"}</span>
          </div>
          <div style={dateBlockStyles}>
            <span style={dateBigStyles}>{dayNumber}</span>
            <span style={dateSmallStyles}>{monthName} {parsedDate.getFullYear()}</span>
          </div>
          <p style={venueSmallStyles}>at {venue || "Wedding Venue"}</p>
          {venueCity && <p style={cityStyles}>{venueCity}</p>}
          <FloralDivider />
        </div>
      </section>

      {/* ─── Events ─── */}
      {events && events.length > 0 && (
        <section style={eventsSectionStyles}>
          <div style={sectionInnerStyles}>
            <h2 style={sectionTitleStyles}>Wedding Celebrations</h2>
            <div style={eventsGridStyles}>
              {events.map((event, i) => (
                <div key={i} style={eventCardStyles}>
                  <div style={eventIconStyles}>✿</div>
                  <h3 style={eventTitleStyles}>{event.name}</h3>
                  {event.date && <span style={eventInfoStyles}>{new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>}
                  {event.time && <span style={eventInfoStyles}>{event.time}</span>}
                  {event.venue && <span style={{ ...eventInfoStyles, color: "#8a7a6a" }}>{event.venue}</span>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── Couple ─── */}
      <section style={coupleStyles}>
        <div style={sectionInnerStyles}>
          <h2 style={sectionTitleStyles}>The Happy Couple</h2>
          <div style={coupleRowStyles}>
            <div style={coupleCardStyles}>
              <div style={coupleAvatarStyles}>
                <span style={coupleInitStyles}>{(brideName || "B").charAt(0)}</span>
              </div>
              <h3 style={coupleNameCardStyles}>{brideName || "Bride"}</h3>
              {brideParentsNames && <p style={coupleRelStyles}>Daughter of {brideParentsNames}</p>}
            </div>
            <div style={{ fontSize: "32px", color: "#D4A0A0", fontFamily: "'Playfair Display', serif" }}>♥</div>
            <div style={coupleCardStyles}>
              <div style={coupleAvatarStyles}>
                <span style={coupleInitStyles}>{(groomName || "G").charAt(0)}</span>
              </div>
              <h3 style={coupleNameCardStyles}>{groomName || "Groom"}</h3>
              {groomParentsNames && <p style={coupleRelStyles}>Son of {groomParentsNames}</p>}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Countdown ─── */}
      <FloralCountdown weddingDate={parsedDate} venue={venue || "Wedding Venue"} brideName={brideName} groomName={groomName} />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Lora:ital,wght@0,400;0,500;0,600;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');
      `}</style>
    </div>
  );
}

function FloralCountdown({ weddingDate, venue, brideName, groomName }: { weddingDate: Date; venue: string; brideName: string; groomName: string }) {
  const [tl, setTl] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const u = () => { const diff = weddingDate.getTime() - Date.now(); if (diff <= 0) { setTl({ d: 0, h: 0, m: 0, s: 0 }); return; } setTl({ d: Math.floor(diff / 864e5), h: Math.floor((diff / 36e5) % 24), m: Math.floor((diff / 6e4) % 60), s: Math.floor((diff / 1e3) % 60) }); };
    u(); const i = setInterval(u, 1000); return () => clearInterval(i);
  }, [weddingDate]);
  const p = (n: number) => n.toString().padStart(2, "0");

  return (
    <section style={countdownStyles}>
      <div style={sectionInnerStyles}>
        <span style={{ ...labelStyles, color: "#b08a7a" }}>COUNTING THE DAYS</span>
        <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
          {[{ v: tl.d, l: "Days" }, { v: tl.h, l: "Hours" }, { v: tl.m, l: "Minutes" }, { v: tl.s, l: "Seconds" }].map(u => (
            <div key={u.l} style={{ textAlign: "center" }}>
              <div style={countNumStyles}>{p(u.v)}</div>
              <div style={countLblStyles}>{u.l}</div>
            </div>
          ))}
        </div>
        <p style={{ ...venueSmallStyles, marginTop: "24px" }}>{venue}</p>
        <div style={{ marginTop: "40px", paddingTop: "24px", borderTop: "1px solid rgba(212,160,160,0.2)", textAlign: "center" }}>
          <p style={{ fontFamily: "'Lora', serif", fontSize: "13px", color: "#b08a7a" }}>With love,</p>
          <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", color: "#D4A0A0", marginTop: "4px" }}>{(brideName || "B").charAt(0)} & {(groomName || "G").charAt(0)}</p>
        </div>
      </div>
    </section>
  );
}

function FloralDivider() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "12px", width: "200px", margin: "0 auto" }}>
      <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, transparent, #D4A0A0, transparent)" }} />
      <span style={{ color: "#D4A0A0", fontSize: "12px" }}>✿</span>
      <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, transparent, #D4A0A0, transparent)" }} />
    </div>
  );
}

// ─── Styles ───
const rootStyles: React.CSSProperties = { fontFamily: "'Lora', 'Cormorant Garamond', serif", color: "#4a3f35", overflowX: "hidden", background: "#FDF8F4" };

const heroStyles: React.CSSProperties = { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, #FDF8F4 0%, #F5E6E0 50%, #FDF8F4 100%)", position: "relative", overflow: "hidden" };
const heroContentStyles: React.CSSProperties = { textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", zIndex: 2, padding: "40px 24px" };

const floralCornerTL: React.CSSProperties = { position: "absolute", top: 0, left: 0, width: "150px", height: "150px", background: "radial-gradient(circle at top left, rgba(212,160,160,0.15), transparent 70%)", zIndex: 1 };
const floralCornerBR: React.CSSProperties = { position: "absolute", bottom: 0, right: 0, width: "150px", height: "150px", background: "radial-gradient(circle at bottom right, rgba(184,197,176,0.15), transparent 70%)", zIndex: 1 };

const labelStyles: React.CSSProperties = { fontSize: "10px", letterSpacing: "5px", textTransform: "uppercase", color: "#b08a7a" };
const brideNameStyles: React.CSSProperties = { fontFamily: "'Playfair Display', serif", fontSize: "clamp(40px, 12vw, 64px)", fontWeight: 400, fontStyle: "italic", color: "#D4A0A0", lineHeight: 1.1, margin: "8px 0" };
const groomNameStyles: React.CSSProperties = { fontFamily: "'Playfair Display', serif", fontSize: "clamp(40px, 12vw, 64px)", fontWeight: 400, fontStyle: "italic", color: "#B8C5B0", lineHeight: 1.1, margin: "8px 0" };
const andStyles: React.CSSProperties = { fontFamily: "'Playfair Display', serif", fontSize: "24px", color: "#b08a7a", fontStyle: "italic" };
const heroLineStyles: React.CSSProperties = { width: "60px", height: "1px", background: "#D4A0A0", margin: "16px 0" };
const dateLabelStyles: React.CSSProperties = { fontFamily: "'Cormorant Garamond', serif", fontSize: "16px", letterSpacing: "4px", color: "#8a7a6a" };
const venueTextStyles: React.CSSProperties = { fontFamily: "'Lora', serif", fontSize: "13px", color: "#a09080" };

const invitationStyles: React.CSSProperties = { background: "#FEFBF7", padding: "0" };
const sectionInnerStyles: React.CSSProperties = { maxWidth: "500px", margin: "0 auto", padding: "80px 28px", display: "flex", flexDirection: "column", alignItems: "center", gap: "24px", textAlign: "center" };
const inviteSubStyles: React.CSSProperties = { fontFamily: "'Cormorant Garamond', serif", fontSize: "16px", color: "#8a7a6a" };
const inviteCopyStyles: React.CSSProperties = { fontFamily: "'Lora', serif", fontSize: "14px", color: "#a09080", lineHeight: 1.8 };
const highlightNameStyles: React.CSSProperties = { fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 8vw, 38px)", fontStyle: "italic", color: "#4a3f35" };
const dateBlockStyles: React.CSSProperties = { display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" };
const dateBigStyles: React.CSSProperties = { fontFamily: "'Playfair Display', serif", fontSize: "clamp(56px, 16vw, 72px)", color: "#D4A0A0", lineHeight: 1 };
const dateSmallStyles: React.CSSProperties = { fontSize: "11px", letterSpacing: "5px", color: "#b08a7a", textTransform: "uppercase" };
const venueSmallStyles: React.CSSProperties = { fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", color: "#6a5a4a", fontStyle: "italic" };
const cityStyles: React.CSSProperties = { fontSize: "13px", color: "#a09080" };

const eventsSectionStyles: React.CSSProperties = { background: "linear-gradient(to bottom, #FDF8F4, #F5E6E0, #FDF8F4)" };
const sectionTitleStyles: React.CSSProperties = { fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 7vw, 32px)", color: "#4a3f35", fontStyle: "italic" };
const eventsGridStyles: React.CSSProperties = { display: "grid", gridTemplateColumns: "1fr", gap: "16px", width: "100%" };
const eventCardStyles: React.CSSProperties = { padding: "28px 20px", background: "rgba(255,255,255,0.7)", border: "1px solid rgba(212,160,160,0.2)", borderRadius: "12px", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" };
const eventIconStyles: React.CSSProperties = { fontSize: "18px", color: "#D4A0A0" };
const eventTitleStyles: React.CSSProperties = { fontFamily: "'Playfair Display', serif", fontSize: "18px", color: "#4a3f35", letterSpacing: "3px" };
const eventInfoStyles: React.CSSProperties = { fontFamily: "'Lora', serif", fontSize: "13px", color: "#6a5a4a" };

const coupleStyles: React.CSSProperties = { background: "#FEFBF7" };
const coupleRowStyles: React.CSSProperties = { display: "flex", flexDirection: "column", alignItems: "center", gap: "24px" };
const coupleCardStyles: React.CSSProperties = { display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" };
const coupleAvatarStyles: React.CSSProperties = { width: "140px", height: "140px", borderRadius: "50%", border: "2px solid rgba(212,160,160,0.3)", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, rgba(212,160,160,0.1), rgba(184,197,176,0.1))" };
const coupleInitStyles: React.CSSProperties = { fontFamily: "'Playfair Display', serif", fontSize: "48px", color: "rgba(212,160,160,0.3)", fontStyle: "italic" };
const coupleNameCardStyles: React.CSSProperties = { fontFamily: "'Playfair Display', serif", fontSize: "20px", color: "#4a3f35", fontStyle: "italic" };
const coupleRelStyles: React.CSSProperties = { fontSize: "12px", color: "#a09080" };

const countdownStyles: React.CSSProperties = { background: "linear-gradient(135deg, #FDF8F4 0%, #F5E6E0 50%, #FDF8F4 100%)", minHeight: "60vh", display: "flex", alignItems: "center" };
const countNumStyles: React.CSSProperties = { fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 10vw, 48px)", color: "#D4A0A0", lineHeight: 1 };
const countLblStyles: React.CSSProperties = { fontSize: "9px", letterSpacing: "3px", color: "#b08a7a", textTransform: "uppercase", marginTop: "8px" };
