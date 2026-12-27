"use client";

import { useEffect, useState } from "react";
import type { TemplateProps } from "@/templates/types";
import { formatDay, mapsLink, parseDay, weddingMoment } from "../shared/helpers";

// ═══════════════════════════════════════════════════════════
// Modern Minimal — Clean Contemporary Wedding Invitation
// Black, white, gold palette with bold sans-serif typography
// ═══════════════════════════════════════════════════════════

export default function ModernMinimalTemplate({
  brideName,
  groomName,
  weddingDate,
  venue,
  venueCity,
  googleMapsLink,
  events,
  brideParentsNames,
  groomParentsNames,
  bridePhoto,
  groomPhoto,
}: TemplateProps) {
  const parsedDate = parseDay(weddingDate) ?? new Date();
  const startsAt = weddingMoment({ weddingDate, events }) ?? parsedDate.getTime();
  const dayNumber = parsedDate.getDate().toString().padStart(2, "0");
  const monthNumber = (parsedDate.getMonth() + 1).toString().padStart(2, "0");
  const year = parsedDate.getFullYear();
  const monthName = parsedDate.toLocaleDateString("en-IN", { month: "long" }).toUpperCase();
  const dayName = parsedDate.toLocaleDateString("en-IN", { weekday: "long" });

  return (
    <div style={rootStyles}>
      {/* ─── Hero ─── */}
      <section style={heroStyles}>
        <div style={heroInnerStyles}>
          <div style={heroGrid}>
            <div style={heroLeft}>
              <span style={tagStyles}>WEDDING INVITATION</span>
              <div style={namesBlock}>
                <h1 style={modernNameStyles}>{brideName || "Bride"}</h1>
                <div style={andLineStyles}>
                  <div style={lineStyles} />
                  <span style={andTextStyles}>&</span>
                  <div style={lineStyles} />
                </div>
                <h1 style={modernNameStyles}>{groomName || "Groom"}</h1>
              </div>
            </div>
            <div style={heroRight}>
              <div style={dateCircleStyles}>
                <span style={dateCircleDayStyles}>{dayNumber}</span>
                <span style={dateCircleMonthStyles}>{monthName}</span>
                <span style={dateCircleYearStyles}>{year}</span>
              </div>
            </div>
          </div>
          <div style={heroBottomStyles}>
            <span style={venueBotStyles}>{venue || "Wedding Venue"}{venueCity ? ` — ${venueCity}` : ""}</span>
          </div>
        </div>
      </section>

      {/* ─── Details ─── */}
      <section style={detailsStyles}>
        <div style={sectionInnerStyles}>
          <span style={tagStyles}>THE DETAILS</span>
          <div style={detailGridStyles}>
            <div style={detailItemStyles}>
              <span style={detailLabelStyles}>DATE</span>
              <span style={detailValueStyles}>{dayName}, {monthName} {dayNumber}</span>
            </div>
            <div style={detailItemStyles}>
              <span style={detailLabelStyles}>CITY</span>
              <span style={detailValueStyles}>{venueCity || year}</span>
            </div>
            <div style={detailItemStyles}>
              <span style={detailLabelStyles}>VENUE</span>
              <span style={detailValueStyles}>{venue || "To be announced"}</span>
            </div>
            <div style={detailItemStyles}>
              <span style={detailLabelStyles}>WITH THE BLESSINGS OF</span>
              <span style={detailValueStyles}>{[groomParentsNames, brideParentsNames].filter(Boolean).join(" and ") || "The families"}</span>
            </div>
          </div>
          <a href={mapsLink({ venue, venueCity, googleMapsLink })} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", padding: "13px 26px", border: "1px solid #1a1a1a", color: "#1a1a1a", fontSize: "15px" }}>Open the map</a>
        </div>
      </section>

      {/* ─── Events ─── */}
      {events && events.length > 0 && (
        <section style={eventsSectionStyles}>
          <div style={sectionInnerStyles}>
            <span style={tagStyles}>SCHEDULE</span>
            <h2 style={modernHeadingStyles}>Events Timeline</h2>
            <div style={{ width: "100%" }}>
              {events.map((event, i) => (
                <div key={i} style={timelineItemStyles}>
                  <div style={timelineDotStyles} />
                  {i < events.length - 1 && <div style={timelineLineStyles} />}
                  <div style={timelineContentStyles}>
                    <h3 style={timelineNameStyles}>{event.name}</h3>
                    <div style={timelineMetaStyles}>
                      {event.date && <span>{formatDay(event.date, { day: "numeric", month: "short" })}</span>}
                      {event.time && <span>· {event.time}</span>}
                    </div>
                    {event.venue && <span style={timelineVenueStyles}>{event.venue}</span>}
                    {event.dresscode && <span style={timelineVenueStyles}>Wear: {event.dresscode}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── Couple ─── */}
      <section style={coupleSectStyles}>
        <div style={sectionInnerStyles}>
          <span style={tagStyles}>THE COUPLE</span>
          <div style={coupleGridStyles}>
            <div style={coupleItemStyles}>
              <div style={coupleSquareStyles}>
                {bridePhoto ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={bridePhoto} alt={brideName} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "inherit" }} />
                ) : (
                  <span style={coupleLetterStyles}>{(brideName || "B").charAt(0)}</span>
                )}
              </div>
              <h3 style={coupleFullNameStyles}>{brideName || "Bride"}</h3>
              {brideParentsNames && <p style={coupleParentStyles}>{brideParentsNames}</p>}
            </div>
            <div style={coupleItemStyles}>
              <div style={coupleSquareStyles}>
                {groomPhoto ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={groomPhoto} alt={groomName} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "inherit" }} />
                ) : (
                  <span style={coupleLetterStyles}>{(groomName || "G").charAt(0)}</span>
                )}
              </div>
              <h3 style={coupleFullNameStyles}>{groomName || "Groom"}</h3>
              {groomParentsNames && <p style={coupleParentStyles}>{groomParentsNames}</p>}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Countdown ─── */}
      <MinimalCountdown startsAt={startsAt} brideName={brideName} groomName={groomName} />

      <style>{`@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap');`}</style>
    </div>
  );
}

function MinimalCountdown({ startsAt, brideName, groomName }: { startsAt: number; brideName: string; groomName: string }) {
  const [tl, setTl] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const u = () => { const diff = startsAt - Date.now(); if (diff <= 0) { setTl({ d: 0, h: 0, m: 0, s: 0 }); return; } setTl({ d: Math.floor(diff / 864e5), h: Math.floor((diff / 36e5) % 24), m: Math.floor((diff / 6e4) % 60), s: Math.floor((diff / 1e3) % 60) }); };
    u(); const i = setInterval(u, 1000); return () => clearInterval(i);
  }, [startsAt]);
  const p = (n: number) => n.toString().padStart(2, "0");

  return (
    <section style={countdownSectionStyles}>
      <div style={sectionInnerStyles}>
        <span style={{ ...tagStyles, color: "rgba(255,255,255,0.75)" }}>COUNTING DOWN</span>
        <div style={{ display: "flex", gap: "24px", justifyContent: "center", flexWrap: "wrap" }}>
          {[{ v: tl.d, l: "DAYS" }, { v: tl.h, l: "HRS" }, { v: tl.m, l: "MIN" }, { v: tl.s, l: "SEC" }].map(u => (
            <div key={u.l} style={{ textAlign: "center" }}>
              <div style={countNumStyles}>{p(u.v)}</div>
              <div style={countLblStyles}>{u.l}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: "48px", borderTop: "1px solid rgba(201,168,76,0.2)", paddingTop: "24px", textAlign: "center" }}>
          <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(255,255,255,0.75)", letterSpacing: "1.5px" }}>
            {(brideName || "B").charAt(0)} + {(groomName || "G").charAt(0)}
          </span>
        </div>
      </div>
    </section>
  );
}

// ─── Styles ───
const rootStyles: React.CSSProperties = { fontFamily: "'Outfit', sans-serif", color: "#1a1a1a", overflowX: "hidden", background: "#FFFFFF" };

const heroStyles: React.CSSProperties = { minHeight: "100vh", display: "flex", alignItems: "center", background: "#FFFFFF", borderBottom: "1px solid #eee" };
const heroInnerStyles: React.CSSProperties = { width: "100%", maxWidth: "600px", margin: "0 auto", padding: "60px 28px" };
const heroGrid: React.CSSProperties = { display: "flex", flexDirection: "column", alignItems: "center", gap: "40px" };
const heroLeft: React.CSSProperties = { display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" };
const heroRight: React.CSSProperties = { display: "flex", justifyContent: "center" };

const tagStyles: React.CSSProperties = { fontSize: "13px", letterSpacing: "1.5px", textTransform: "uppercase", color: "#666", fontWeight: 500 };
const namesBlock: React.CSSProperties = { display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" };
const modernNameStyles: React.CSSProperties = { fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 11vw, 56px)", fontWeight: 400, color: "#1a1a1a", lineHeight: 1.1, textAlign: "center" };
const andLineStyles: React.CSSProperties = { display: "flex", alignItems: "center", gap: "16px", width: "200px" };
const lineStyles: React.CSSProperties = { flex: 1, height: "1px", background: "#8A6D1F" };
const andTextStyles: React.CSSProperties = { fontFamily: "'Playfair Display', serif", fontSize: "18px", color: "#8A6D1F", fontStyle: "italic" };

const dateCircleStyles: React.CSSProperties = { width: "140px", height: "140px", borderRadius: "50%", border: "2px solid #1a1a1a", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px" };
const dateCircleDayStyles: React.CSSProperties = { fontFamily: "'Playfair Display', serif", fontSize: "42px", color: "#1a1a1a", lineHeight: 1 };
const dateCircleMonthStyles: React.CSSProperties = { fontSize: "13px", letterSpacing: "1.5px", color: "#666", textTransform: "uppercase" };
const dateCircleYearStyles: React.CSSProperties = { fontSize: "14px", color: "#666" };

const heroBottomStyles: React.CSSProperties = { marginTop: "32px", textAlign: "center" };
const venueBotStyles: React.CSSProperties = { fontSize: "14px", letterSpacing: "1.5px", color: "#666", textTransform: "uppercase" };

const detailsStyles: React.CSSProperties = { background: "#FAFAF8", borderBottom: "1px solid #eee" };
const sectionInnerStyles: React.CSSProperties = { maxWidth: "540px", margin: "0 auto", padding: "80px 28px", display: "flex", flexDirection: "column", alignItems: "center", gap: "28px", textAlign: "center" };
const detailGridStyles: React.CSSProperties = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", width: "100%" };
const detailItemStyles: React.CSSProperties = { display: "flex", flexDirection: "column", gap: "6px", textAlign: "center" };
const detailLabelStyles: React.CSSProperties = { fontSize: "13px", letterSpacing: "1.5px", color: "#8A6D1F", textTransform: "uppercase", fontWeight: 600 };
const detailValueStyles: React.CSSProperties = { fontFamily: "'Playfair Display', serif", fontSize: "16px", color: "#1a1a1a" };

const eventsSectionStyles: React.CSSProperties = { background: "#FFFFFF", borderBottom: "1px solid #eee" };
const modernHeadingStyles: React.CSSProperties = { fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 7vw, 32px)", color: "#1a1a1a" };
const timelineItemStyles: React.CSSProperties = { display: "flex", gap: "20px", paddingBottom: "28px", position: "relative" };
const timelineDotStyles: React.CSSProperties = { width: "10px", height: "10px", borderRadius: "50%", background: "#8A6D1F", marginTop: "6px", flexShrink: 0, zIndex: 1 };
const timelineLineStyles: React.CSSProperties = { position: "absolute", left: "4px", top: "20px", width: "2px", height: "calc(100% - 10px)", background: "#eee" };
const timelineContentStyles: React.CSSProperties = { display: "flex", flexDirection: "column", gap: "4px", textAlign: "left" };
const timelineNameStyles: React.CSSProperties = { fontFamily: "'Playfair Display', serif", fontSize: "18px", color: "#1a1a1a" };
const timelineMetaStyles: React.CSSProperties = { fontSize: "15px", color: "#666", display: "flex", gap: "6px" };
const timelineVenueStyles: React.CSSProperties = { fontSize: "14px", color: "#666" };

const coupleSectStyles: React.CSSProperties = { background: "#FAFAF8", borderBottom: "1px solid #eee" };
const coupleGridStyles: React.CSSProperties = { display: "flex", gap: "40px", justifyContent: "center", flexWrap: "wrap" };
const coupleItemStyles: React.CSSProperties = { display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" };
const coupleSquareStyles: React.CSSProperties = { width: "136px", height: "170px", border: "2px solid #1a1a1a", display: "flex", alignItems: "center", justifyContent: "center" };
const coupleLetterStyles: React.CSSProperties = { fontFamily: "'Playfair Display', serif", fontSize: "42px", color: "rgba(26,26,26,0.15)" };
const coupleFullNameStyles: React.CSSProperties = { fontFamily: "'Playfair Display', serif", fontSize: "18px", color: "#1a1a1a" };
const coupleParentStyles: React.CSSProperties = { fontSize: "14px", color: "#666" };

const countdownSectionStyles: React.CSSProperties = { background: "#1a1a1a", minHeight: "50vh", display: "flex", alignItems: "center" };
const countNumStyles: React.CSSProperties = { fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 10vw, 52px)", color: "#D9BC6A", lineHeight: 1 };
const countLblStyles: React.CSSProperties = { fontSize: "13px", letterSpacing: "1.5px", color: "rgba(255,255,255,0.75)", marginTop: "8px" };
