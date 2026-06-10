"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import type { TemplateProps } from "@/templates/types";

// ═══════════════════════════════════════════════════════════
// PARADIGM 3: EARTHY MINIMALIST
// Organic shapes, archways, soft floating elements, warm ambient glow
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
    
    // Soft gradient scratch layer
    const grad = ctx.createLinearGradient(0, 0, 0, rect.height);
    grad.addColorStop(0, subtle);
    grad.addColorStop(1, muted);
    ctx.fillStyle = grad;
    
    // Arch shape for scratch mask
    ctx.beginPath();
    ctx.moveTo(0, rect.height);
    ctx.lineTo(0, rect.width / 2);
    ctx.arc(rect.width / 2, rect.width / 2, rect.width / 2, Math.PI, 0);
    ctx.lineTo(rect.width, rect.height);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = bg;
    ctx.font = "12px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Scratch to reveal", rect.width / 2, rect.height / 2 + 10);
  }, [bg, muted, subtle]);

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
    ctx.arc(x, y, 35, 0, Math.PI * 2);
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
    <div style={{ position: "relative", display: "inline-block", width: "300px", height: "380px", overflow: "hidden" }}>
      {/* The Revealed Arch */}
      <div style={{ position: "absolute", inset: 0, background: subtle, borderRadius: "150px 150px 0 0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px" }}>
        <span style={{ fontSize: "11px", letterSpacing: "3px", color: muted, textTransform: "uppercase", marginBottom: "16px", fontFamily: "'Outfit', sans-serif" }}>Save The Date</span>
        <div style={{ fontSize: "36px", fontWeight: 400, color: text, textAlign: "center", lineHeight: 1.2 }}>{dateText}</div>
        {isRevealed && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ marginTop: "24px", fontSize: "24px", color: muted }}>✦</motion.div>}
      </div>
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", cursor: "grab", opacity: isRevealed ? 0 : 1, transition: "opacity 1.5s ease", touchAction: "none" }} onMouseDown={() => setIsScratching(true)} onMouseUp={() => setIsScratching(false)} onMouseLeave={() => setIsScratching(false)} onMouseMove={handleMove} onTouchStart={() => setIsScratching(true)} onTouchEnd={() => setIsScratching(false)} onTouchMove={handleMove} />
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
    <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
      {units.map((u, i) => (
        <motion.div 
          key={u.label} 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 1 }}
          viewport={{ once: true }}
          style={{ background: subtle, borderRadius: "50px 50px 0 0", padding: "32px 16px 24px", minWidth: "80px", textAlign: "center" }}
        >
          <div style={{ fontSize: "36px", fontWeight: 400, color: text, lineHeight: 1 }}>{u.value.toString().padStart(2, "0")}</div>
          <div style={{ fontSize: "10px", letterSpacing: "2px", color: muted, textTransform: "uppercase", marginTop: "16px", fontFamily: "'Outfit', sans-serif" }}>{u.label}</div>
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

  const text = "#F4F1EA";
  const muted = "#D4AF37";
  const subtle = "#16422C";
  const bg = "#0B2B1B";

  return (
    <div style={{ fontFamily: "'Cinzel', serif", background: bg, color: text, minHeight: "100vh", overflowX: "hidden" }}>
      
      {/* Particles/Effects */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
        {Array.from({ length: 20 }).map((_, i) => (<div key={i} className="firefly" style={{left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 5}s`, animationDuration: `${5 + Math.random() * 5}s`}} />))}
      </div>

      {/* EARTHY MINIMAL HERO */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 24px", zIndex: 10 }}>
        
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.5, ease: "easeOut" }} style={{
          width: "100%", maxWidth: "400px", aspectRatio: "3/4", borderRadius: "200px 200px 0 0", overflow: "hidden", position: "relative",
          boxShadow: `0 40px 80px ${subtle}`, marginBottom: "40px"
        }}>
          <div style={{
            position: "absolute", inset: 0,
            backgroundImage: "url('/templates/emerald-forest/hero-bg.png')",
            backgroundSize: "cover", backgroundPosition: "center",
          }} />
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, transparent 0%, ${bg} 100%)` }} />
        </motion.div>

        <div style={{ textAlign: "center", position: "relative" }}>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }} style={{ fontSize: "11px", letterSpacing: "6px", color: muted, textTransform: "uppercase", marginBottom: "24px", fontFamily: "'Outfit', sans-serif" }}>
            Join us in celebration
          </motion.div>

          <motion.h1 className="" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 1 }} style={{ fontSize: "clamp(48px, 12vw, 80px)", fontWeight: 400, lineHeight: 1, color: text, margin: 0 }}>
            {brideName || "Bride"}
          </motion.h1>
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1, duration: 0.5 }} style={{ fontSize: "20px", color: muted, margin: "12px 0", fontStyle: "italic" }}>
            and
          </motion.div>
          <motion.h1 className="" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 1 }} style={{ fontSize: "clamp(48px, 12vw, 80px)", fontWeight: 400, lineHeight: 1, color: text, margin: 0 }}>
            {groomName || "Groom"}
          </motion.h1>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 1 }}>
            <div style={{ width: "40px", height: "1px", background: muted, margin: "32px auto" }} />
            <div style={{ fontSize: "14px", letterSpacing: "4px", color: text, textTransform: "uppercase", fontFamily: "'Outfit', sans-serif" }}>
              {dateFormatted}
            </div>
            <div style={{ marginTop: "8px", fontSize: "12px", color: muted, fontFamily: "'Outfit', sans-serif" }}>
              {venue || "Wedding Venue"}{venueCity ? ` · ${venueCity}` : ""}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ORGANIC SCRATCH REVEAL */}
      <section style={{ padding: "120px 24px", textAlign: "center", position: "relative", zIndex: 10 }}>
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}>
          <div style={{ fontSize: "11px", letterSpacing: "5px", color: muted, textTransform: "uppercase", marginBottom: "16px", fontFamily: "'Outfit', sans-serif" }}>Save the Date</div>
          <h2 className="" style={{ fontSize: "clamp(32px, 6vw, 48px)", fontWeight: 400, color: text, margin: "0 0 48px 0" }}>Scratch to Reveal</h2>
          <ScratchToReveal dateText={`${dayNumber} ${monthName}\n${yearStr}`} bg={bg} text={text} muted={muted} subtle={subtle} />
        </motion.div>
      </section>

      {/* ORGANIC COUNTDOWN */}
      <section style={{ padding: "80px 24px 120px", textAlign: "center", position: "relative", zIndex: 10 }}>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}>
          <div style={{ fontSize: "11px", letterSpacing: "5px", color: muted, textTransform: "uppercase", marginBottom: "16px", fontFamily: "'Outfit', sans-serif" }}>Counting Down</div>
          <h2 className="" style={{ fontSize: "clamp(32px, 6vw, 48px)", fontWeight: 400, color: text, margin: "0 0 56px 0" }}>To Our Forever</h2>
          <CountdownTimer targetDate={parsedDate} text={text} muted={muted} subtle={subtle} bg={bg} />
        </motion.div>
      </section>

      {/* ASYMMETRICAL EVENTS */}
      {events && events.length > 0 && (
        <section style={{ padding: "120px 24px", background: subtle, position: "relative", zIndex: 10 }}>
          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: "80px" }}>
              <div style={{ fontSize: "11px", letterSpacing: "5px", color: muted, textTransform: "uppercase", marginBottom: "16px", fontFamily: "'Outfit', sans-serif" }}>Celebrations</div>
              <h2 className="" style={{ fontSize: "clamp(32px, 6vw, 48px)", fontWeight: 400, color: text, margin: 0 }}>Wedding Events</h2>
            </motion.div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "64px" }}>
              {events.map((event, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 40 }} 
                  whileInView={{ opacity: 1, y: 0 }} 
                  viewport={{ once: true }} 
                  transition={{ delay: 0.1, duration: 0.8 }}
                  style={{
                    display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center",
                    background: bg, padding: "48px 32px", borderRadius: i % 2 === 0 ? "100px 100px 0 0" : "0 0 100px 100px",
                    maxWidth: "500px", margin: i % 2 === 0 ? "0 auto 0 0" : "0 0 0 auto",
                    border: `1px solid ${muted}20`
                  }}>
                  <div style={{ fontSize: "24px", color: muted, marginBottom: "16px" }}>✦</div>
                  <h3 style={{ fontSize: "24px", fontWeight: 400, color: text, margin: "0 0 16px 0" }}>{event.name}</h3>
                  <div style={{ width: "30px", height: "1px", background: muted, margin: "0 auto 16px" }} />
                  <div style={{ fontSize: "14px", color: text, lineHeight: 1.8, fontFamily: "'Outfit', sans-serif" }}>
                    {event.date && <div>{new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</div>}
                    {event.time && <div>{event.time}</div>}
                    {event.venue && <div style={{ marginTop: "8px" }}>{event.venue}</div>}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ORGANIC VENUE */}
      <section style={{ padding: "120px 24px", textAlign: "center", position: "relative", zIndex: 10 }}>
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} style={{ maxWidth: "500px", margin: "0 auto" }}>
          <div style={{ fontSize: "11px", letterSpacing: "5px", color: muted, textTransform: "uppercase", marginBottom: "16px", fontFamily: "'Outfit', sans-serif" }}>The Venue</div>
          <h2 className="" style={{ fontSize: "clamp(32px, 6vw, 48px)", fontWeight: 400, color: text, margin: "0 0 16px 0" }}>{venue || "Wedding Venue"}</h2>
          {venueCity && <div style={{ fontSize: "16px", color: muted, marginBottom: "48px", fontFamily: "'Outfit', sans-serif" }}>{venueCity}</div>}

          <div style={{ background: subtle, borderRadius: "50%", width: "240px", height: "240px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", margin: "0 auto", border: `1px solid ${muted}30` }}>
            <div style={{ fontSize: "32px", marginBottom: "16px" }}>📍</div>
            <a href={googleMapsLink || `https://maps.google.com/?q=${encodeURIComponent((venue || "") + " " + (venueCity || ""))}`} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", borderBottom: `1px solid ${text}`, color: text, paddingBottom: "4px", fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", textDecoration: "none", fontFamily: "'Outfit', sans-serif" }}>
              Open in Maps
            </a>
          </div>
        </motion.div>
      </section>

      {/* CSS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@300;400;600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400&family=Outfit:wght@200;300;400;500&family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap');
        .firefly { position: absolute; width: 4px; height: 4px; background: #D4AF37; border-radius: 50%; box-shadow: 0 0 10px 2px rgba(212, 175, 55, 0.8); animation: float-firefly 5s ease-in-out infinite alternate; z-index: 1; } @keyframes float-firefly { 0% { transform: translate(0, 0) scale(1); opacity: 0.2; } 100% { transform: translate(20px, -30px) scale(1.5); opacity: 1; } }
      `}</style>
    </div>
  );
}
