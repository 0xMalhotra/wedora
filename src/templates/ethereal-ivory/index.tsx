"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { TemplateProps } from "@/templates/types";

// ═══════════════════════════════════════════════════════════
// Ethereal Ivory — Immersive Glass & Light Luxury Template
// Features: Ambient floating ivory light orbs, Frosted glass panels,
//           Interactive 3D card tilt physics, Crisp Typography.
// ═══════════════════════════════════════════════════════════

/* ─── 3D Tilt Glass Card ─── */
function TiltGlassCard({ children, style = {} }: { children: React.ReactNode, style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for buttery physics
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        ...style
      }}
      className="glass-panel"
    >
      <div style={{ transform: "translateZ(30px)" }}>
        {children}
      </div>
    </motion.div>
  );
}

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
    <div style={{ display: "flex", gap: "24px", alignItems: "baseline", flexWrap: "wrap", justifyContent: "center" }}>
      {[
        { label: "Days", value: time.days },
        { label: "Hours", value: time.hours },
        { label: "Mins", value: time.minutes },
        { label: "Secs", value: time.seconds },
      ].map((u, i) => (
        <div key={u.label} style={{ display: "flex", flexDirection: "column", gap: "8px", width: "70px", textAlign: "center" }}>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "40px", fontWeight: 300, color: "#1A1816", lineHeight: 1 }}>
            {u.value.toString().padStart(2, "0")}
          </div>
          <div style={{ fontSize: "10px", letterSpacing: "4px", color: "rgba(26,24,22,0.5)", textTransform: "uppercase", fontFamily: "'Outfit', sans-serif" }}>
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
  events,
}: TemplateProps) {
  const parsedDate = weddingDate ? new Date(weddingDate) : new Date();
  const dateFormatted = parsedDate.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const textDark = "#1A1816";
  const textMuted = "#8C837A";

  return (
    <div style={{ fontFamily: "'Cormorant Garamond', serif", background: "#FDFCF8", color: textDark, minHeight: "100vh", overflowX: "hidden", position: "relative" }}>
      
      {/* ═══ AMBIENT IVORY LIGHT ORBS ═══ */}
      <div className="ambient-container">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="orb orb-4" />
      </div>

      <div style={{ position: "relative", zIndex: 10 }}>
        
        {/* ═══ CINEMATIC HERO ═══ */}
        <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "24px" }}>
          
          <TiltGlassCard style={{ padding: "80px 40px", textAlign: "center", width: "100%", maxWidth: "800px", display: "flex", flexDirection: "column", alignItems: "center", gap: "40px" }}>
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: mounted ? 1 : 0, y: mounted ? 0 : 20 }} transition={{ duration: 1, delay: 0.2 }}
              style={{ fontSize: "12px", letterSpacing: "8px", color: textMuted, textTransform: "uppercase", fontFamily: "'Outfit', sans-serif" }}
            >
              The Union Of
            </motion.div>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
              <motion.h1 
                initial={{ opacity: 0, filter: "blur(10px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ duration: 1.5, delay: 0.4 }}
                className="elegant-text"
                style={{ fontSize: "clamp(60px, 12vw, 120px)", fontWeight: 300, lineHeight: 0.9, margin: 0, color: textDark }}
              >
                {brideName || "Bride"}
              </motion.h1>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.5, delay: 0.8 }}
                style={{ fontSize: "40px", fontWeight: 300, fontStyle: "italic", color: "rgba(26,24,22,0.3)" }}
              >
                &amp;
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, filter: "blur(10px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ duration: 1.5, delay: 0.6 }}
                className="elegant-text"
                style={{ fontSize: "clamp(60px, 12vw, 120px)", fontWeight: 300, lineHeight: 0.9, margin: 0, color: textDark }}
              >
                {groomName || "Groom"}
              </motion.h1>
            </div>

            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5, delay: 1 }}
              style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "20px" }}
            >
              <div style={{ fontSize: "14px", letterSpacing: "4px", color: textDark, textTransform: "uppercase", fontFamily: "'Outfit', sans-serif" }}>
                {dateFormatted}
              </div>
              <div style={{ fontSize: "12px", letterSpacing: "2px", color: textMuted, fontFamily: "'Outfit', sans-serif" }}>
                {venueCity || "Wedding Venue"}
              </div>
            </motion.div>
          </TiltGlassCard>

          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} transition={{ duration: 2, delay: 1.5 }}
            className="scroll-indicator"
            style={{ position: "absolute", bottom: "40px", width: "1px", height: "60px", background: "linear-gradient(to bottom, rgba(26,24,22,0), rgba(26,24,22,0.6))" }}
          />
        </section>

        {/* ═══ 3D EVENTS GRID ═══ */}
        {events && events.length > 0 && (
          <section style={{ padding: "140px 24px", perspective: "1000px" }}>
            <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: "80px" }}>
                <div style={{ fontSize: "12px", letterSpacing: "6px", color: textMuted, textTransform: "uppercase", fontFamily: "'Outfit', sans-serif", marginBottom: "16px" }}>The Celebration</div>
                <h2 className="elegant-text" style={{ fontSize: "56px", fontWeight: 300, margin: 0, color: textDark }}>Wedding Events</h2>
              </motion.div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "40px" }}>
                {events.map((event, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, delay: i * 0.1 }}>
                    <TiltGlassCard style={{ padding: "40px", height: "100%" }}>
                      <div style={{ fontSize: "12px", fontFamily: "'Outfit', sans-serif", letterSpacing: "4px", color: "rgba(26,24,22,0.4)", marginBottom: "16px" }}>
                        EVENT 0{i + 1}
                      </div>
                      <h3 style={{ fontSize: "32px", fontWeight: 400, color: textDark, margin: "0 0 24px 0", letterSpacing: "1px" }}>{event.name}</h3>
                      <div style={{ fontSize: "15px", color: textMuted, lineHeight: 2, fontFamily: "'Outfit', sans-serif" }}>
                        {event.date && <div>{new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</div>}
                        {event.time && <div>{event.time}</div>}
                        {event.venue && <div>{event.venue}</div>}
                      </div>
                      {event.dresscode && (
                        <div style={{ marginTop: "32px", paddingTop: "24px", borderTop: `1px solid rgba(26,24,22,0.1)`, fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", color: textDark, fontFamily: "'Outfit', sans-serif" }}>
                          Attire: <span style={{ fontStyle: "italic", color: textMuted }}>{event.dresscode}</span>
                        </div>
                      )}
                    </TiltGlassCard>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ═══ GLASS COUNTDOWN & VENUE ═══ */}
        <section style={{ padding: "0 24px 140px 24px" }}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: "40px" }}>
            
            <TiltGlassCard style={{ padding: "60px 40px", textAlign: "center" }}>
              <div style={{ fontSize: "12px", letterSpacing: "6px", color: textMuted, textTransform: "uppercase", fontFamily: "'Outfit', sans-serif", marginBottom: "24px" }}>Counting Down</div>
              <h2 className="elegant-text" style={{ fontSize: "40px", fontWeight: 300, margin: "0 0 40px 0", color: textDark }}>To Forever</h2>
              <CountdownTimer targetDate={parsedDate} />
            </TiltGlassCard>

            <TiltGlassCard style={{ padding: "60px 40px", textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
              <div style={{ fontSize: "12px", letterSpacing: "6px", color: textMuted, textTransform: "uppercase", fontFamily: "'Outfit', sans-serif", marginBottom: "24px" }}>Location</div>
              <h2 className="elegant-text" style={{ fontSize: "40px", fontWeight: 300, margin: "0 0 16px 0", color: textDark }}>{venue || "Wedding Venue"}</h2>
              {venueCity && <div style={{ fontSize: "16px", color: textMuted, marginBottom: "40px", fontFamily: "'Outfit', sans-serif", fontWeight: 200, letterSpacing: "4px" }}>{venueCity}</div>}

              <a
                href={googleMapsLink || `https://maps.google.com/?q=${encodeURIComponent((venue || "") + " " + (venueCity || ""))}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  background: "rgba(26,24,22,0.05)",
                  border: "1px solid rgba(26,24,22,0.2)",
                  color: textDark,
                  padding: "16px 40px",
                  fontSize: "12px",
                  letterSpacing: "4px",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  fontFamily: "'Outfit', sans-serif",
                  borderRadius: "50px",
                  transition: "all 0.4s ease",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = textDark; e.currentTarget.style.color = "#FDFCF8"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(26,24,22,0.05)"; e.currentTarget.style.color = textDark; }}
              >
                View Map
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </TiltGlassCard>

          </motion.div>
        </section>

      </div>

      {/* ═══ CSS ═══ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Outfit:wght@200;300;400;500;600&display=swap');

        /* Ambient Ivory Lighting Background */
        .ambient-container {
          position: fixed;
          inset: 0;
          overflow: hidden;
          z-index: 0;
          background: #FDFCF8;
        }

        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.8;
          animation: float 20s infinite ease-in-out alternate;
        }

        .orb-1 {
          top: -10%; left: -10%;
          width: 50vw; height: 50vw;
          background: #EBE3D5; /* Warm cream/sand */
          animation-delay: 0s;
        }

        .orb-2 {
          bottom: -20%; right: -10%;
          width: 60vw; height: 60vw;
          background: #F2ECE4; /* Soft ivory */
          animation-delay: -5s;
        }

        .orb-3 {
          top: 40%; left: 30%;
          width: 40vw; height: 40vw;
          background: #E5DFD3; /* Light champagne */
          animation-delay: -10s;
        }

        .orb-4 {
          top: 10%; right: 20%;
          width: 30vw; height: 30vw;
          background: #F5F2EC; /* Very light ivory */
          animation-delay: -15s;
        }

        @keyframes float {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(10%, 10%) scale(1.1); }
          100% { transform: translate(-10%, -5%) scale(0.9); }
        }

        /* True Glassmorphism Panel (Light version) */
        .glass-panel {
          background: rgba(255, 255, 255, 0.4);
          backdrop-filter: blur(30px);
          -webkit-backdrop-filter: blur(30px);
          border: 1px solid rgba(255, 255, 255, 0.8);
          border-radius: 24px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.05),
                      inset 0 1px 0 rgba(255, 255, 255, 0.8);
          overflow: hidden;
          position: relative;
        }
        
        /* Subtle diagonal shine over the glass */
        .glass-panel::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%, rgba(255,255,255,0.2) 100%);
          pointer-events: none;
        }

        /* Elegant Crisp Typography */
        .elegant-text {
          text-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
        }

        @keyframes pulseScroll {
          0%, 100% { transform: scaleY(1); opacity: 0.3; }
          50% { transform: scaleY(1.5); opacity: 0.8; }
        }
        .scroll-indicator {
          transform-origin: top;
          animation: pulseScroll 2s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
}
