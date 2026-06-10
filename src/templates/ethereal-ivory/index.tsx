"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import type { TemplateProps } from "@/templates/types";

// ═══════════════════════════════════════════════════════════
// Ethereal Ivory — Minimalist Modern Luxury Wedding Invitation
// Features: Clean typography, Scratch-to-reveal, Countdown,
//           Events Grid, Venue+Maps, Dress Code
// ═══════════════════════════════════════════════════════════

/* ─── Scratch Card (Marble Style) ─── */
function ScratchCard({ dateText }: { dateText: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isScratching, setIsScratching] = useState(false);
  const scratchPercent = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    // Brushed marble overlay
    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, "#D5CFC5");
    grad.addColorStop(0.3, "#C9C2B8");
    grad.addColorStop(0.6, "#BEB7AD");
    grad.addColorStop(1, "#D0C9BF");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Subtle grain texture lines
    ctx.strokeStyle = "rgba(255,255,255,0.15)";
    ctx.lineWidth = 0.5;
    for (let i = 0; i < 20; i++) {
      const y = Math.random() * rect.height;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(rect.width, y + (Math.random() - 0.5) * 10);
      ctx.stroke();
    }

    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.font = "11px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Scratch to reveal →", rect.width / 2, rect.height / 2 + 4);
  }, []);

  const scratch = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    scratchPercent.current += 0.9;
    if (scratchPercent.current > 35) setIsRevealed(true);
  }, [isRevealed]);

  const handleMove = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!isScratching) return;
    const point = "touches" in e ? e.touches[0] : e;
    scratch(point.clientX, point.clientY);
  }, [isScratching, scratch]);

  return (
    <div style={{ position: "relative", display: "inline-block", borderRadius: "12px", overflow: "hidden", boxShadow: "0 2px 20px rgba(0,0,0,0.06)" }}>
      <div style={{
        padding: "28px 56px",
        background: "#FAFAF7",
        textAlign: "center",
        fontFamily: "'Outfit', sans-serif",
      }}>
        <span style={{ fontSize: "10px", letterSpacing: "4px", color: "#A09080", textTransform: "uppercase" as const }}>Save The Date</span>
        <div style={{ fontSize: "28px", fontWeight: 300, color: "#2C2C2C", marginTop: "8px", fontFamily: "'Cormorant Garamond', serif" }}>{dateText}</div>
        {isRevealed && <div style={{ fontSize: "14px", marginTop: "6px", color: "#A09080" }}>We can&apos;t wait!</div>}
      </div>

      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          cursor: "grab",
          opacity: isRevealed ? 0 : 1,
          transition: "opacity 0.6s ease",
          touchAction: "none",
        }}
        onMouseDown={() => setIsScratching(true)}
        onMouseUp={() => setIsScratching(false)}
        onMouseLeave={() => setIsScratching(false)}
        onMouseMove={handleMove}
        onTouchStart={() => setIsScratching(true)}
        onTouchEnd={() => setIsScratching(false)}
        onTouchMove={handleMove}
      />
    </div>
  );
}

/* ─── Countdown (Typography-focused) ─── */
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
    <div style={{ display: "flex", gap: "24px", justifyContent: "center", alignItems: "baseline", flexWrap: "wrap" as const }}>
      {[
        { label: "Days", value: time.days },
        { label: "Hours", value: time.hours },
        { label: "Min", value: time.minutes },
        { label: "Sec", value: time.seconds },
      ].map((u, i, arr) => (
        <div key={u.label} style={{ display: "flex", alignItems: "baseline", gap: "24px" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "48px", fontWeight: 300, color: "#2C2C2C", lineHeight: 1 }}>
              {u.value.toString().padStart(2, "0")}
            </div>
            <div style={{ fontSize: "9px", letterSpacing: "3px", color: "#A09080", textTransform: "uppercase" as const, marginTop: "4px" }}>
              {u.label}
            </div>
          </div>
          {i < arr.length - 1 && (
            <span style={{ fontSize: "32px", color: "#D5CFC5", fontWeight: 200, lineHeight: 1 }}>:</span>
          )}
        </div>
      ))}
    </div>
  );
}

/* ─── Main Template ─── */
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

  const text = "#2C2C2C";
  const muted = "#A09080";
  const subtle = "#D5CFC5";

  return (
    <div style={{ fontFamily: "'Cormorant Garamond', serif", background: "#FAFAF7", color: text, minHeight: "100vh", overflowX: "hidden" as const }}>

      {/* ═══ HERO SECTION ═══ */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        {/* Decorative watercolor accent */}
        <div style={{
          position: "absolute",
          right: "-10%",
          top: "-5%",
          width: "60%",
          height: "70%",
          backgroundImage: "url('/templates/ethereal-ivory/hero-bg.png')",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          opacity: 0.25,
          filter: "saturate(0.7)",
        }} />

        <div style={{
          position: "relative",
          zIndex: 10,
          textAlign: "center",
          padding: "40px 24px",
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(20px)",
          transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1)",
        }}>
          <div style={{ fontSize: "10px", letterSpacing: "6px", color: muted, textTransform: "uppercase" as const, marginBottom: "24px", fontFamily: "'Outfit', sans-serif" }}>
            We&apos;re Getting Married
          </div>

          <h1 style={{ fontSize: "clamp(48px, 14vw, 96px)", fontWeight: 300, lineHeight: 1, color: text, margin: 0 }}>
            {groomName || "Groom"}
          </h1>
          <div style={{ fontSize: "14px", color: subtle, margin: "12px 0", letterSpacing: "6px", textTransform: "uppercase" as const, fontFamily: "'Outfit', sans-serif" }}>and</div>
          <h1 style={{ fontSize: "clamp(48px, 14vw, 96px)", fontWeight: 300, lineHeight: 1, color: text, margin: 0 }}>
            {brideName || "Bride"}
          </h1>

          {/* Thin decorative line */}
          <div style={{ width: "60px", height: "1px", background: subtle, margin: "32px auto" }} />

          <div style={{ fontSize: "12px", letterSpacing: "4px", color: muted, textTransform: "uppercase" as const, fontFamily: "'Outfit', sans-serif" }}>
            {dateFormatted}
          </div>
          <div style={{ marginTop: "6px", fontSize: "12px", color: `${muted}99`, fontFamily: "'Outfit', sans-serif" }}>
            {venue || "Wedding Venue"}{venueCity ? ` · ${venueCity}` : ""}
          </div>

          <div className="ivory-bounce" style={{ marginTop: "56px", opacity: 0.3 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={muted} strokeWidth="1"><path d="M12 5v14M5 12l7 7 7-7" /></svg>
          </div>
        </div>
      </section>

      {/* ═══ SCRATCH TO REVEAL ═══ */}
      <section style={{ padding: "100px 24px", textAlign: "center", position: "relative", zIndex: 20 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div style={{ width: "40px", height: "1px", background: subtle, margin: "0 auto 24px" }} />
          <div style={{ fontSize: "10px", letterSpacing: "5px", color: muted, textTransform: "uppercase" as const, marginBottom: "12px", fontFamily: "'Outfit', sans-serif" }}>The Date</div>
          <h2 style={{ fontSize: "clamp(28px, 5vw, 36px)", fontWeight: 300, color: text, margin: "0 0 36px 0" }}>Scratch to Reveal</h2>
          <ScratchCard dateText={`${dayNumber} ${monthName} ${yearStr}`} />
        </motion.div>
      </section>

      {/* ═══ COUNTDOWN ═══ */}
      <section style={{ padding: "100px 24px", textAlign: "center", background: "#F5F4F0" }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div style={{ fontSize: "10px", letterSpacing: "5px", color: muted, textTransform: "uppercase" as const, marginBottom: "12px", fontFamily: "'Outfit', sans-serif" }}>Counting Down</div>
          <h2 style={{ fontSize: "clamp(28px, 5vw, 36px)", fontWeight: 300, color: text, margin: "0 0 48px 0" }}>To Our Forever</h2>
          <CountdownTimer targetDate={parsedDate} />
        </motion.div>
      </section>

      {/* ═══ EVENTS GRID ═══ */}
      {events && events.length > 0 && (
        <section style={{ padding: "100px 24px" }}>
          <div style={{ maxWidth: "700px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <div style={{ width: "40px", height: "1px", background: subtle, margin: "0 auto 24px" }} />
              <div style={{ fontSize: "10px", letterSpacing: "5px", color: muted, textTransform: "uppercase" as const, marginBottom: "12px", fontFamily: "'Outfit', sans-serif" }}>Schedule</div>
              <h2 style={{ fontSize: "clamp(28px, 5vw, 36px)", fontWeight: 300, color: text, margin: 0 }}>Wedding Events</h2>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
              {events.map((event, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  style={{
                    background: "#FFFFFF",
                    borderRadius: "12px",
                    padding: "28px",
                    border: `1px solid ${subtle}40`,
                    transition: "box-shadow 0.3s ease",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                    <h3 style={{ fontSize: "20px", fontWeight: 500, color: text, margin: 0 }}>{event.name}</h3>
                    {event.dresscode && (
                      <span style={{
                        fontSize: "9px",
                        letterSpacing: "2px",
                        color: muted,
                        textTransform: "uppercase" as const,
                        background: "#F5F4F0",
                        padding: "4px 10px",
                        borderRadius: "20px",
                        fontFamily: "'Outfit', sans-serif",
                        whiteSpace: "nowrap" as const,
                      }}>
                        {event.dresscode}
                      </span>
                    )}
                  </div>

                  <div style={{ fontSize: "13px", color: muted, lineHeight: 1.8, fontFamily: "'Outfit', sans-serif" }}>
                    {event.date && <div>{new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</div>}
                    {event.time && <div>{event.time}</div>}
                    {event.venue && <div>{event.venue}</div>}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══ DRESS CODE ═══ */}
      {events && events.some(e => e.dresscode) && (
        <section style={{ padding: "100px 24px", textAlign: "center", background: "#F5F4F0" }}>
          <div style={{ fontSize: "10px", letterSpacing: "5px", color: muted, textTransform: "uppercase" as const, marginBottom: "12px", fontFamily: "'Outfit', sans-serif" }}>What To Wear</div>
          <h2 style={{ fontSize: "clamp(28px, 5vw, 36px)", fontWeight: 300, color: text, margin: "0 0 48px 0" }}>Dress Code</h2>
          <div style={{ maxWidth: "500px", margin: "0 auto" }}>
            {events.filter(e => e.dresscode).map((event, i) => (
              <div key={i} style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "16px 0",
                borderBottom: i < events.filter(e => e.dresscode).length - 1 ? `1px solid ${subtle}40` : "none",
              }}>
                <span style={{ fontSize: "16px", fontWeight: 500, color: text }}>{event.name}</span>
                <span style={{ fontSize: "13px", color: muted, fontStyle: "italic", fontFamily: "'Outfit', sans-serif" }}>{event.dresscode}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ═══ VENUE ═══ */}
      <section style={{ padding: "100px 24px", textAlign: "center" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ maxWidth: "500px", margin: "0 auto" }}
        >
          <div style={{ width: "40px", height: "1px", background: subtle, margin: "0 auto 24px" }} />
          <div style={{ fontSize: "10px", letterSpacing: "5px", color: muted, textTransform: "uppercase" as const, marginBottom: "12px", fontFamily: "'Outfit', sans-serif" }}>Location</div>
          <h2 style={{ fontSize: "clamp(28px, 5vw, 36px)", fontWeight: 300, color: text, margin: "0 0 12px 0" }}>{venue || "Wedding Venue"}</h2>
          {venueCity && <div style={{ fontSize: "14px", color: muted, marginBottom: "36px", fontFamily: "'Outfit', sans-serif" }}>{venueCity}</div>}

          <a
            href={googleMapsLink || `https://maps.google.com/?q=${encodeURIComponent((venue || "") + " " + (venueCity || ""))}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: text,
              color: "#FAFAF7",
              padding: "14px 32px",
              borderRadius: "50px",
              fontSize: "11px",
              letterSpacing: "3px",
              textTransform: "uppercase" as const,
              textDecoration: "none",
              fontWeight: 500,
              fontFamily: "'Outfit', sans-serif",
              transition: "background 0.3s",
            }}
          >
            Get Directions
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </motion.div>
      </section>

      {/* ═══ THE COUPLE ═══ */}
      <section style={{ padding: "100px 24px", textAlign: "center", background: "#F5F4F0" }}>
        <div style={{ fontSize: "10px", letterSpacing: "5px", color: muted, textTransform: "uppercase" as const, marginBottom: "12px", fontFamily: "'Outfit', sans-serif" }}>Together</div>
        <h2 style={{ fontSize: "clamp(28px, 5vw, 36px)", fontWeight: 300, color: text, margin: "0 0 48px 0" }}>The Couple</h2>

        <div style={{ display: "flex", gap: "40px", justifyContent: "center", alignItems: "center", flexWrap: "wrap" as const }}>
          {/* Groom */}
          <div style={{ textAlign: "center" }}>
            <div style={{
              width: "130px",
              height: "130px",
              borderRadius: "50%",
              background: "#EEECE6",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 16px",
              border: `2px solid ${subtle}`,
            }}>
              <span style={{ fontSize: "40px", color: muted, fontWeight: 300 }}>{(groomName || "G").charAt(0)}</span>
            </div>
            <div style={{ fontSize: "20px", fontWeight: 500, color: text }}>{groomName || "Groom"}</div>
            {groomParentsNames && <div style={{ fontSize: "12px", color: muted, marginTop: "4px", fontFamily: "'Outfit', sans-serif" }}>Son of {groomParentsNames}</div>}
          </div>

          <div style={{ fontSize: "16px", color: subtle, fontWeight: 300 }}>&</div>

          {/* Bride */}
          <div style={{ textAlign: "center" }}>
            <div style={{
              width: "130px",
              height: "130px",
              borderRadius: "50%",
              background: "#EEECE6",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 16px",
              border: `2px solid ${subtle}`,
            }}>
              <span style={{ fontSize: "40px", color: muted, fontWeight: 300 }}>{(brideName || "B").charAt(0)}</span>
            </div>
            <div style={{ fontSize: "20px", fontWeight: 500, color: text }}>{brideName || "Bride"}</div>
            {brideParentsNames && <div style={{ fontSize: "12px", color: muted, marginTop: "4px", fontFamily: "'Outfit', sans-serif" }}>Daughter of {brideParentsNames}</div>}
          </div>
        </div>
      </section>

      {/* ═══ RSVP / FOOTER ═══ */}
      <section style={{ padding: "100px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: "400px", margin: "0 auto" }}>
          <div style={{ width: "40px", height: "1px", background: subtle, margin: "0 auto 24px" }} />
          <h2 style={{ fontSize: "clamp(28px, 5vw, 36px)", fontWeight: 300, color: text, margin: "0 0 16px 0" }}>
            We Would Love<br />to See You There
          </h2>
          <p style={{ fontSize: "14px", color: muted, lineHeight: 1.7, fontFamily: "'Outfit', sans-serif" }}>
            Please honour us with your presence as we begin this beautiful journey together.
          </p>

          <div style={{ marginTop: "60px", fontSize: "12px", color: `${muted}66`, fontFamily: "'Outfit', sans-serif" }}>
            Made with care by Wedora
          </div>
        </div>
      </section>

      {/* ═══ CSS ═══ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Outfit:wght@200;300;400;500;600&display=swap');

        @keyframes ivory-bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-8px); }
          60% { transform: translateY(-4px); }
        }
        .ivory-bounce { animation: ivory-bounce 2.5s infinite; }
      `}</style>
    </div>
  );
}
