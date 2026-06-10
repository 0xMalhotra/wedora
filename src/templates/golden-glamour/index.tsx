"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import type { TemplateProps } from "@/templates/types";

// ═══════════════════════════════════════════════════════════
// PARADIGM 2: CLASSIC EDITORIAL
// Elegant, bordered, opulent, with serif typography and regal accents
// ═══════════════════════════════════════════════════════════

/* ─── Scratch-to-Reveal Component ─── */
function ScratchToReveal({ dateText, bg, text, muted, subtle }: any) {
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
    ctx.fillStyle = subtle;
    ctx.fillRect(0, 0, rect.width, rect.height);
    
    // Create an elegant pattern overlay on the scratch area
    ctx.strokeStyle = muted;
    ctx.lineWidth = 1;
    for (let i = 0; i < rect.width; i += 20) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, rect.height); ctx.stroke();
    }
    for (let i = 0; i < rect.height; i += 20) {
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(rect.width, i); ctx.stroke();
    }

    ctx.fillStyle = bg;
    ctx.fillRect(rect.width/2 - 80, rect.height/2 - 20, 160, 40);
    ctx.fillStyle = text;
    ctx.font = "italic 16px serif";
    ctx.textAlign = "center";
    ctx.fillText("Scratch carefully...", rect.width / 2, rect.height / 2 + 5);
  }, [bg, muted, subtle, text]);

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
    ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.fill();
    scratchPercent.current += 2;
    if (scratchPercent.current > 60) setIsRevealed(true);
  }, [isRevealed]);

  const handleMove = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!isScratching) return;
    const point = "touches" in e ? e.touches[0] : e;
    scratch(point.clientX, point.clientY);
  }, [isScratching, scratch]);

  return (
    <div style={{ position: "relative", display: "inline-block", padding: "16px", border: `1px solid ${muted}`, background: bg }}>
      <div style={{ border: `1px dashed ${muted}`, padding: "40px 60px", background: subtle, textAlign: "center", minWidth: "280px" }}>
        <span style={{ fontSize: "14px", letterSpacing: "4px", color: muted, textTransform: "uppercase", fontStyle: "italic" }}>The Date is Set</span>
        <div style={{ fontSize: "32px", fontWeight: 400, color: text, marginTop: "16px", fontFamily: "'Playfair Display', serif" }}>{dateText}</div>
      </div>
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 16, width: "calc(100% - 32px)", height: "calc(100% - 32px)", cursor: "crosshair", opacity: isRevealed ? 0 : 1, transition: "opacity 1.5s ease", touchAction: "none" }} onMouseDown={() => setIsScratching(true)} onMouseUp={() => setIsScratching(false)} onMouseLeave={() => setIsScratching(false)} onMouseMove={handleMove} onTouchStart={() => setIsScratching(true)} onTouchEnd={() => setIsScratching(false)} onTouchMove={handleMove} />
    </div>
  );
}

/* ─── Countdown Component ─── */
function CountdownTimer({ targetDate, text, muted, subtle, bg }: any) {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const update = () => {
      const diff = targetDate.getTime() - Date.now();
      if (diff <= 0) return;
      setTime({
        days: Math.floor(diff / 864e5),
        hours: Math.floor((diff / 36e5) % 24),
        minutes: Math.floor((diff / 6e4) % 60),
        seconds: Math.floor((diff / 1e3) % 60),
      });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const units = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ];

  return (
    <div style={{ display: "flex", gap: "24px", justifyContent: "center", flexWrap: "wrap" }}>
      {units.map((u, i) => (
        <motion.div 
          key={u.label} 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.1, duration: 0.8 }}
          viewport={{ once: true }}
          style={{ background: bg, border: `2px solid ${muted}`, padding: "24px", minWidth: "100px", textAlign: "center", position: "relative" }}
        >
          {/* Decorative corners */}
          <div style={{ position: "absolute", top: -4, left: -4, width: 8, height: 8, background: muted }} />
          <div style={{ position: "absolute", top: -4, right: -4, width: 8, height: 8, background: muted }} />
          <div style={{ position: "absolute", bottom: -4, left: -4, width: 8, height: 8, background: muted }} />
          <div style={{ position: "absolute", bottom: -4, right: -4, width: 8, height: 8, background: muted }} />
          
          <div style={{ fontSize: "40px", fontWeight: 400, color: text, lineHeight: 1, fontFamily: "'Playfair Display', serif" }}>{u.value.toString().padStart(2, "0")}</div>
          <div style={{ fontSize: "10px", letterSpacing: "4px", color: muted, textTransform: "uppercase", marginTop: "12px", fontFamily: "'Outfit', sans-serif" }}>{u.label}</div>
        </motion.div>
      ))}
    </div>
  );
}

export default function Template({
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
  const dayNumber = parsedDate.getDate().toString().padStart(2, "0");
  const monthName = parsedDate.toLocaleDateString("en-IN", { month: "long" }).toUpperCase();
  const yearStr = parsedDate.getFullYear().toString();
  
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const text = "#F5DEB3";
  const muted = "#D4AF37";
  const subtle = "#1A1A1A";
  const bg = "#0A0A0A";

  return (
    <div style={{ fontFamily: "'Playfair Display', serif", background: bg, color: text, minHeight: "100vh", overflowX: "hidden" }}>
      {/* CSS Extas */}
      

      {/* CLASSIC EDITORIAL HERO */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
        
        {/* Ornate Border Frame */}
        <div style={{ position: "absolute", inset: "24px", border: `1px solid ${muted}80`, zIndex: 1, pointerEvents: "none" }}>
          <div style={{ position: "absolute", inset: "8px", border: `1px solid ${muted}40` }} />
        </div>

        <div style={{ width: "100%", maxWidth: "800px", background: subtle, padding: "8px", position: "relative", zIndex: 10, boxShadow: `0 20px 40px rgba(0,0,0,0.2)` }}>
          <div style={{ border: `1px solid ${muted}`, padding: "60px 24px", textAlign: "center", background: bg, overflow: "hidden", position: "relative" }}>
            
            <motion.div initial={{ scale: 1.1, opacity: 0 }} animate={{ scale: 1, opacity: 0.15 }} transition={{ duration: 2, ease: "easeOut" }} style={{
              position: "absolute", inset: 0,
              backgroundImage: "url('/templates/golden-glamour/hero-bg.png')",
              backgroundSize: "cover", backgroundPosition: "center", zIndex: 0
            }} />

            <div style={{ position: "relative", zIndex: 10 }}>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }} style={{ fontSize: "14px", letterSpacing: "8px", color: muted, textTransform: "uppercase", marginBottom: "40px", fontStyle: "italic" }}>
                Request the pleasure of your company
              </motion.div>

              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <motion.h1 className="glitter" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1, duration: 1 }} style={{ fontSize: "clamp(48px, 12vw, 96px)", fontWeight: 400, lineHeight: 1, color: text, margin: 0 }}>
                  {brideName || "Bride"}
                </motion.h1>
                <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 1.5, duration: 1 }} style={{ fontSize: "24px", color: muted, fontStyle: "italic", margin: "8px 0" }}>
                  &amp;
                </motion.div>
                <motion.h1 className="glitter" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.2, duration: 1 }} style={{ fontSize: "clamp(48px, 12vw, 96px)", fontWeight: 400, lineHeight: 1, color: text, margin: 0 }}>
                  {groomName || "Groom"}
                </motion.h1>
              </div>

              <motion.div initial={{ width: 0 }} animate={{ width: "120px" }} transition={{ delay: 2, duration: 1 }} style={{ height: "1px", background: muted, margin: "48px auto" }} />

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 1 }} style={{ fontSize: "16px", letterSpacing: "4px", color: text, textTransform: "uppercase" }}>
                {dateFormatted}
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4, duration: 1 }} style={{ marginTop: "12px", fontSize: "14px", color: muted, fontStyle: "italic" }}>
                {venue || "Wedding Venue"}{venueCity ? `, ${venueCity}` : ""}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL SCRATCH REVEAL */}
      <section style={{ padding: "120px 24px", textAlign: "center", background: subtle }}>
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}>
          <div style={{ fontSize: "12px", letterSpacing: "6px", color: muted, textTransform: "uppercase", marginBottom: "16px", fontStyle: "italic" }}>Mark Your Calendar</div>
          <h2 className="glitter" style={{ fontSize: "clamp(36px, 8vw, 64px)", fontWeight: 400, color: text, margin: "0 0 48px 0" }}>Scratch to Reveal</h2>
          <ScratchToReveal dateText={`${dayNumber} ${monthName} ${yearStr}`} bg={bg} text={text} muted={muted} subtle={subtle} />
        </motion.div>
      </section>

      {/* EDITORIAL COUNTDOWN */}
      <section style={{ padding: "120px 24px", textAlign: "center", background: bg }}>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}>
          <div style={{ fontSize: "12px", letterSpacing: "6px", color: muted, textTransform: "uppercase", marginBottom: "16px", fontStyle: "italic" }}>Awaiting The Day</div>
          <h2 className="glitter" style={{ fontSize: "clamp(36px, 8vw, 64px)", fontWeight: 400, color: text, margin: "0 0 56px 0" }}>Time Until We Wed</h2>
          <CountdownTimer targetDate={parsedDate} text={text} muted={muted} subtle={subtle} bg={bg} />
        </motion.div>
      </section>

      {/* EDITORIAL EVENTS */}
      {events && events.length > 0 && (
        <section style={{ padding: "120px 24px", background: subtle }}>
          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: "80px" }}>
              <div style={{ fontSize: "12px", letterSpacing: "6px", color: muted, textTransform: "uppercase", marginBottom: "16px", fontStyle: "italic" }}>The Festivities</div>
              <h2 className="glitter" style={{ fontSize: "clamp(36px, 8vw, 64px)", fontWeight: 400, color: text, margin: 0 }}>Wedding Events</h2>
            </motion.div>

            <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
              {events.map((event, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }} 
                  whileInView={{ opacity: 1, x: 0 }} 
                  viewport={{ once: true }} 
                  transition={{ duration: 1 }}
                  style={{
                    display: "flex",
                    flexDirection: i % 2 === 0 ? "row" : "row-reverse",
                    alignItems: "center",
                    gap: "32px",
                    background: bg,
                    padding: "32px",
                    border: `1px solid ${muted}40`,
                  }}>
                  <div style={{ flex: 1, textAlign: i % 2 === 0 ? "right" : "left" }}>
                    <h3 style={{ fontSize: "28px", fontWeight: 400, color: text, margin: "0 0 12px 0" }}>{event.name}</h3>
                    <div style={{ fontSize: "14px", color: text, fontStyle: "italic", marginBottom: "8px" }}>{event.date ? new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : ""}</div>
                    <div style={{ fontSize: "12px", color: muted, letterSpacing: "2px", textTransform: "uppercase", fontFamily: "'Outfit', sans-serif" }}>{event.time}</div>
                  </div>
                  
                  <div style={{ width: "1px", height: "80px", background: muted }} />
                  
                  <div style={{ flex: 1, textAlign: i % 2 === 0 ? "left" : "right" }}>
                    <div style={{ fontSize: "16px", color: text, marginBottom: "8px" }}>{event.venue}</div>
                    {event.dresscode && <div style={{ fontSize: "12px", color: muted, fontStyle: "italic", fontFamily: "'Outfit', sans-serif" }}>Attire: {event.dresscode}</div>}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* EDITORIAL VENUE */}
      <section style={{ padding: "120px 24px", textAlign: "center", background: bg }}>
        <div style={{ maxWidth: "600px", margin: "0 auto", border: `1px solid ${muted}`, padding: "8px" }}>
          <div style={{ border: `1px solid ${muted}40`, padding: "64px 32px" }}>
            <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}>
              <div style={{ fontSize: "12px", letterSpacing: "6px", color: muted, textTransform: "uppercase", marginBottom: "16px", fontStyle: "italic" }}>The Location</div>
              <h2 className="glitter" style={{ fontSize: "clamp(32px, 8vw, 56px)", fontWeight: 400, color: text, margin: "0 0 16px 0" }}>{venue || "Wedding Venue"}</h2>
              {venueCity && <div style={{ fontSize: "16px", color: muted, marginBottom: "48px", fontStyle: "italic" }}>{venueCity}</div>}

              <a href={googleMapsLink || `https://maps.google.com/?q=${encodeURIComponent((venue || "") + " " + (venueCity || ""))}`} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", background: "transparent", color: text, border: `1px solid ${text}`, padding: "16px 36px", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", textDecoration: "none", fontWeight: 400, transition: "all 0.3s ease" }}>
                Open in Maps
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CSS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@300;400;600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400&family=Outfit:wght@200;300;400;500&family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap');
        .glitter { animation: shimmer 3s infinite; } @keyframes shimmer { 0%, 100% { opacity: 0.8; } 50% { opacity: 1; text-shadow: 0 0 15px #D4AF37; } }
      `}</style>
    </div>
  );
}
