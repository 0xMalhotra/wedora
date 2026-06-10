"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { TemplateProps } from "@/templates/types";

// ═══════════════════════════════════════════════════════════
// Ethereal Ivory — Vogue Editorial Luxury Template
// Features: Real paper texture, Gold foil stamping, Infinite marquee,
//           Asymmetrical layout, Cinematic Framer Motion reveals.
// ═══════════════════════════════════════════════════════════

function CountdownTimer({ targetDate }: { targetDate: Date }) {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const update = () => {
      const diff = targetDate.getTime() - Date.now();
      if (diff <= 0) return;
      setTime({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div style={{ display: "flex", gap: "32px", alignItems: "baseline", flexWrap: "wrap", marginTop: "24px" }}>
      {[
        { label: "Days", value: time.days },
        { label: "Hours", value: time.hours },
        { label: "Mins", value: time.minutes },
        { label: "Secs", value: time.seconds },
      ].map((u, i) => (
        <div key={u.label} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "40px", fontWeight: 300, color: "#1A1A1A", lineHeight: 1 }}>
            {u.value.toString().padStart(2, "0")}
          </div>
          <div style={{ fontSize: "10px", letterSpacing: "4px", color: "#8C837A", textTransform: "uppercase", fontFamily: "'Outfit', sans-serif" }}>
            {u.label}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function EtherealIvoryTemplate({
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
  const dayNumber = parsedDate.getDate().toString().padStart(2, "0");
  const monthName = parsedDate.toLocaleDateString("en-IN", { month: "long" }).toUpperCase();
  const yearStr = parsedDate.getFullYear().toString();

  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const { scrollYProgress } = useScroll();
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, -150]);

  const text = "#1A1A1A";
  const muted = "#8C837A";
  const subtle = "#D4CFC7";

  return (
    <div style={{ fontFamily: "'Cormorant Garamond', serif", background: "#F4F3EF", color: text, minHeight: "100vh", overflowX: "hidden", position: "relative" }}>
      
      {/* GLOBAL PAPER TEXTURE OVERLAY */}
      <div className="paper-texture" />

      {/* ═══ HERO SECTION (VOGUE EDITORIAL) ═══ */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "40px 24px" }}>
        
        {/* Subtle geometric border */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ position: "absolute", inset: "24px", border: `1px solid ${subtle}`, pointerEvents: "none", zIndex: 1 }} 
        />

        <div style={{ position: "relative", zIndex: 10, maxWidth: "1200px", margin: "0 auto", width: "100%" }}>
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: mounted ? 1 : 0, y: mounted ? 0 : 20 }} transition={{ duration: 1, delay: 0.2 }}
            style={{ fontSize: "11px", letterSpacing: "8px", color: muted, textTransform: "uppercase", marginBottom: "40px", fontFamily: "'Outfit', sans-serif" }}
          >
            The Wedding Of
          </motion.div>

          <div style={{ position: "relative" }}>
            <motion.h1 
              initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, delay: 0.4 }}
              style={{ fontSize: "clamp(60px, 16vw, 140px)", fontWeight: 300, lineHeight: 0.8, color: text, margin: 0, position: "relative", zIndex: 2 }}
            >
              {brideName || "Bride"}
            </motion.h1>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.5, delay: 0.8 }}
              className="gold-foil"
              style={{ fontSize: "clamp(80px, 20vw, 180px)", fontWeight: 300, position: "absolute", top: "20%", left: "10%", zIndex: 1, opacity: 0.15, fontStyle: "italic" }}
            >
              &amp;
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, delay: 0.6 }}
              style={{ fontSize: "clamp(60px, 16vw, 140px)", fontWeight: 300, lineHeight: 0.8, color: text, margin: 0, textAlign: "right", paddingRight: "10%", position: "relative", zIndex: 2 }}
            >
              {groomName || "Groom"}
            </motion.h1>
          </div>

          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5, delay: 1 }}
            style={{ marginTop: "80px", display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderTop: `1px solid ${subtle}`, paddingTop: "24px" }}
          >
            <div style={{ fontSize: "12px", letterSpacing: "4px", color: text, textTransform: "uppercase", fontFamily: "'Outfit', sans-serif" }}>
              {dateFormatted}
            </div>
            <div style={{ fontSize: "12px", letterSpacing: "2px", color: muted, fontFamily: "'Outfit', sans-serif", textAlign: "right" }}>
              {venueCity || "Wedding Venue"}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══ INFINITE MARQUEE ═══ */}
      <section style={{ padding: "60px 0", borderTop: `1px solid ${subtle}`, borderBottom: `1px solid ${subtle}`, background: "#EAE7DF", overflow: "hidden" }}>
        <div className="marquee-container" style={{ display: "flex", whiteSpace: "nowrap", width: "100%" }}>
          <div className="marquee-content" style={{ display: "inline-block" }}>
            <span style={{ fontSize: "14px", letterSpacing: "12px", color: muted, textTransform: "uppercase", fontFamily: "'Outfit', sans-serif", marginRight: "50px" }}>
              {brideName} &amp; {groomName} • THE WEDDING CELEBRATION • {dateFormatted} •
            </span>
            <span style={{ fontSize: "14px", letterSpacing: "12px", color: muted, textTransform: "uppercase", fontFamily: "'Outfit', sans-serif", marginRight: "50px" }}>
              {brideName} &amp; {groomName} • THE WEDDING CELEBRATION • {dateFormatted} •
            </span>
          </div>
        </div>
      </section>

      {/* ═══ EDITORIAL INTRO ═══ */}
      <section style={{ padding: "140px 24px", position: "relative" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 2fr", gap: "60px", alignItems: "center" }}>
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1 }}>
            <div style={{ fontSize: "10px", letterSpacing: "6px", color: muted, textTransform: "uppercase", fontFamily: "'Outfit', sans-serif", marginBottom: "24px" }}>The Beginning</div>
            <div className="gold-foil" style={{ fontSize: "48px", lineHeight: 1 }}>Two Souls, One Journey</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1, delay: 0.2 }}>
            <p style={{ fontSize: "20px", color: text, lineHeight: 1.8, fontWeight: 300, margin: 0 }}>
              We cordially invite you to join us in witnessing the union of our lives. Surrounded by those we cherish most, we will exchange our vows and begin our forever.
            </p>
            {brideParentsNames && groomParentsNames && (
              <p style={{ fontSize: "14px", color: muted, marginTop: "32px", fontStyle: "italic" }}>
                With blessings from<br/>
                {brideParentsNames} &amp; {groomParentsNames}
              </p>
            )}
          </motion.div>
        </div>
      </section>

      {/* ═══ COUNTDOWN (ASYMMETRICAL) ═══ */}
      <section style={{ padding: "100px 24px", background: "#EAE7DF", position: "relative" }}>
        <motion.div 
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}
          style={{ maxWidth: "1000px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "60px" }}
        >
          <div>
            <div style={{ fontSize: "10px", letterSpacing: "6px", color: muted, textTransform: "uppercase", fontFamily: "'Outfit', sans-serif", marginBottom: "16px" }}>The Countdown</div>
            <h2 style={{ fontSize: "40px", fontWeight: 300, margin: 0, color: text }}>Anticipation<br/>Builds</h2>
          </div>
          <CountdownTimer targetDate={parsedDate} />
        </motion.div>
      </section>

      {/* ═══ EVENTS (MASONRY EDITORIAL) ═══ */}
      {events && events.length > 0 && (
        <section style={{ padding: "140px 24px" }}>
          <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div style={{ fontSize: "10px", letterSpacing: "6px", color: muted, textTransform: "uppercase", fontFamily: "'Outfit', sans-serif", marginBottom: "16px" }}>Itinerary</div>
              <h2 className="gold-foil" style={{ fontSize: "56px", fontWeight: 300, margin: "0 0 80px 0" }}>The Celebrations</h2>
            </motion.div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "40px" }}>
              {events.map((event, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: i * 0.2 }}
                  style={{
                    padding: "40px",
                    border: `1px solid ${subtle}`,
                    position: "relative",
                    background: "rgba(255,255,255,0.4)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <div style={{ position: "absolute", top: "-15px", left: "40px", background: "#F4F3EF", padding: "0 10px", fontSize: "12px", fontFamily: "'Outfit', sans-serif", letterSpacing: "3px", color: muted }}>
                    0{i + 1}
                  </div>
                  <h3 style={{ fontSize: "28px", fontWeight: 400, color: text, margin: "0 0 16px 0", letterSpacing: "1px" }}>{event.name}</h3>
                  <div style={{ fontSize: "14px", color: muted, lineHeight: 2, fontFamily: "'Outfit', sans-serif" }}>
                    {event.date && <div>{new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</div>}
                    {event.time && <div>{event.time}</div>}
                    {event.venue && <div>{event.venue}</div>}
                  </div>
                  {event.dresscode && (
                    <div style={{ marginTop: "24px", paddingTop: "24px", borderTop: `1px solid ${subtle}`, fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: text, fontFamily: "'Outfit', sans-serif" }}>
                      Attire: <span style={{ fontStyle: "italic", color: muted }}>{event.dresscode}</span>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══ VENUE & MAP ═══ */}
      <section style={{ padding: "0 24px 140px 24px" }}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}
          style={{ maxWidth: "1000px", margin: "0 auto", background: "#1A1A1A", color: "#F4F3EF", padding: "80px 40px", textAlign: "center", position: "relative", overflow: "hidden" }}
        >
          {/* Subtle noise in black box */}
          <div className="paper-texture" style={{ opacity: 0.1, filter: "invert(1)" }} />
          
          <div style={{ position: "relative", zIndex: 2 }}>
            <div style={{ fontSize: "10px", letterSpacing: "6px", color: "#8C837A", textTransform: "uppercase", fontFamily: "'Outfit', sans-serif", marginBottom: "24px" }}>The Location</div>
            <h2 className="gold-foil" style={{ fontSize: "clamp(36px, 8vw, 64px)", fontWeight: 300, margin: "0 0 16px 0" }}>{venue || "Wedding Venue"}</h2>
            {venueCity && <div style={{ fontSize: "16px", color: "#D4CFC7", marginBottom: "48px", fontFamily: "'Outfit', sans-serif", fontWeight: 200, letterSpacing: "4px" }}>{venueCity}</div>}

            <a
              href={googleMapsLink || `https://maps.google.com/?q=${encodeURIComponent((venue || "") + " " + (venueCity || ""))}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                border: "1px solid #D4CFC7",
                color: "#F4F3EF",
                padding: "16px 40px",
                fontSize: "12px",
                letterSpacing: "4px",
                textTransform: "uppercase",
                textDecoration: "none",
                fontFamily: "'Outfit', sans-serif",
                transition: "all 0.4s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#F4F3EF"; e.currentTarget.style.color = "#1A1A1A"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#F4F3EF"; }}
            >
              View Map
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
          </div>
        </motion.div>
      </section>

      {/* ═══ CSS ═══ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Outfit:wght@200;300;400;500;600&display=swap');

        /* Genuine fine art paper texture overlay */
        .paper-texture {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          opacity: 0.4;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
        }

        /* Gold Foil Effect */
        .gold-foil {
          background: linear-gradient(to right, #BF953F, #FCF6BA, #B38728, #FBF5B7, #AA771C);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          text-shadow: 0 2px 10px rgba(191, 149, 63, 0.15);
        }

        /* Infinite Marquee */
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-content {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
