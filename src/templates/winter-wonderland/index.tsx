"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { TemplateProps } from "@/templates/types";

// ═══════════════════════════════════════════════════════════
// PARADIGM 1: MODERN GLASSMORPHISM
// Immersive parallax, full-screen backgrounds, frosted glass UI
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
    ctx.fillStyle = muted;
    ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.fillStyle = bg;
    ctx.font = "14px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("✨ Scratch to reveal ✨", rect.width / 2, rect.height / 2 + 5);
  }, [bg, muted]);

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
    ctx.arc(x, y, 25, 0, Math.PI * 2);
    ctx.fill();
    scratchPercent.current += 1.5;
    if (scratchPercent.current > 60) setIsRevealed(true);
  }, [isRevealed]);

  const handleMove = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!isScratching) return;
    const point = "touches" in e ? e.touches[0] : e;
    scratch(point.clientX, point.clientY);
  }, [isScratching, scratch]);

  return (
    <div style={{ position: "relative", display: "inline-block", borderRadius: "24px", overflow: "hidden", border: `1px solid ${muted}60`, boxShadow: `0 10px 40px ${muted}20` }}>
      <div style={{ padding: "40px 60px", background: `linear-gradient(135deg, ${subtle}80, ${subtle}40)`, backdropFilter: "blur(20px)", textAlign: "center" }}>
        <span style={{ fontSize: "11px", letterSpacing: "4px", color: muted, textTransform: "uppercase" }}>Save The Date</span>
        <div style={{ fontSize: "36px", fontWeight: 600, color: text, marginTop: "12px", textShadow: `0 2px 10px ${bg}` }}>{dateText}</div>
      </div>
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", cursor: "grab", opacity: isRevealed ? 0 : 1, transition: "opacity 1s ease", touchAction: "none" }} onMouseDown={() => setIsScratching(true)} onMouseUp={() => setIsScratching(false)} onMouseLeave={() => setIsScratching(false)} onMouseMove={handleMove} onTouchStart={() => setIsScratching(true)} onTouchEnd={() => setIsScratching(false)} onTouchMove={handleMove} />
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
    <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
      {units.map((u, i) => (
        <motion.div 
          key={u.label} 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 0.8 }}
          viewport={{ once: true }}
          style={{ background: `${subtle}40`, backdropFilter: "blur(12px)", borderRadius: "20px", padding: "24px 20px", minWidth: "90px", textAlign: "center", border: `1px solid ${muted}30` }}
        >
          <div style={{ fontSize: "40px", fontWeight: 300, color: text, lineHeight: 1, textShadow: `0 0 20px ${muted}50` }}>{u.value.toString().padStart(2, "0")}</div>
          <div style={{ fontSize: "10px", letterSpacing: "3px", color: muted, textTransform: "uppercase", marginTop: "12px", fontWeight: 600 }}>{u.label}</div>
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

  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const text = "#F0F8FF";
  const muted = "#7DD3FC";
  const subtle = "#152C46";
  const bg = "#0B1726";

  return (
    <div style={{ fontFamily: "'Cormorant Garamond', serif", background: bg, color: text, minHeight: "100vh", overflowX: "hidden" }}>
      {/* IMMERSIVE HERO */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <motion.div style={{
          position: "absolute", inset: "-10%", y: heroY,
          backgroundImage: "url('/templates/winter-wonderland/hero-bg.png')",
          backgroundSize: "cover", backgroundPosition: "center", opacity: 0.6, zIndex: 0
        }} />
        
        {/* Particle Overlays via CSS Extra */}
        <div className="particles-layer" style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }}>
          {Array.from({ length: 30 }).map((_, i) => (<div key={i} className="snow" style={{left: `${Math.random() * 100}%`, animationDuration: `${10 + Math.random() * 10}s`, animationDelay: `-${Math.random() * 10}s`}} />))}
        </div>

        <motion.div style={{
          position: "relative", zIndex: 10, textAlign: "center", padding: "60px 40px",
          background: `radial-gradient(circle at center, ${bg}A0 0%, ${bg}20 100%)`,
          backdropFilter: "blur(8px)", borderRadius: "40px", border: `1px solid ${muted}20`,
          boxShadow: `0 30px 60px ${bg}80`, opacity: heroOpacity
        }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}>
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} style={{ fontSize: "11px", letterSpacing: "8px", color: muted, textTransform: "uppercase", marginBottom: "32px", fontFamily: "'Outfit', sans-serif" }}>
            You're Invited
          </motion.div>

          <h1 className="" style={{ fontSize: "clamp(56px, 16vw, 120px)", fontWeight: 300, lineHeight: 0.9, color: text, margin: 0, letterSpacing: "-2px" }}>
            {brideName || "Bride"}
          </h1>
          <div style={{ fontSize: "32px", color: muted, margin: "24px 0", fontStyle: "italic", fontWeight: 300 }}>&amp;</div>
          <h1 className="" style={{ fontSize: "clamp(56px, 16vw, 120px)", fontWeight: 300, lineHeight: 0.9, color: text, margin: 0, letterSpacing: "-2px" }}>
            {groomName || "Groom"}
          </h1>

          <motion.div initial={{ width: 0 }} animate={{ width: "80px" }} transition={{ delay: 1, duration: 1 }} style={{ height: "1px", background: muted, margin: "48px auto 40px" }} />

          <div style={{ fontSize: "16px", letterSpacing: "4px", color: text, textTransform: "uppercase", fontFamily: "'Outfit', sans-serif" }}>
            {dateFormatted}
          </div>
          <div style={{ marginTop: "12px", fontSize: "13px", color: muted, fontFamily: "'Outfit', sans-serif" }}>
            {venue || "Wedding Venue"}{venueCity ? ` · ${venueCity}` : ""}
          </div>
        </motion.div>
      </section>

      {/* GLASSMORPHISM SCRATCH REVEAL */}
      <section style={{ padding: "120px 24px", textAlign: "center", position: "relative", zIndex: 10 }}>
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}>
          <div style={{ fontSize: "11px", letterSpacing: "6px", color: muted, textTransform: "uppercase", marginBottom: "16px", fontFamily: "'Outfit', sans-serif" }}>The Big Day</div>
          <h2 style={{ fontSize: "clamp(32px, 8vw, 56px)", fontWeight: 300, color: text, margin: "0 0 48px 0" }}>Scratch to Reveal</h2>
          <ScratchToReveal dateText={`${dayNumber} ${monthName} ${yearStr}`} bg={bg} text={text} muted={muted} subtle={subtle} />
        </motion.div>
      </section>

      {/* FLOATING COUNTDOWN */}
      <section style={{ padding: "120px 24px", textAlign: "center", background: `linear-gradient(180deg, ${bg}00, ${subtle}20)`, position: "relative", zIndex: 10 }}>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}>
          <div style={{ fontSize: "11px", letterSpacing: "6px", color: muted, textTransform: "uppercase", marginBottom: "16px", fontFamily: "'Outfit', sans-serif" }}>Counting Every Moment</div>
          <h2 style={{ fontSize: "clamp(32px, 8vw, 56px)", fontWeight: 300, color: text, margin: "0 0 56px 0" }}>Until We Say I Do</h2>
          <CountdownTimer targetDate={parsedDate} text={text} muted={muted} subtle={subtle} bg={bg} />
        </motion.div>
      </section>

      {/* IMMERSIVE EVENTS GRID */}
      {events && events.length > 0 && (
        <section style={{ padding: "120px 24px", position: "relative", zIndex: 10 }}>
          <div style={{ maxWidth: "900px", margin: "0 auto" }}>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: "64px" }}>
              <div style={{ fontSize: "11px", letterSpacing: "6px", color: muted, textTransform: "uppercase", marginBottom: "16px", fontFamily: "'Outfit', sans-serif" }}>Celebrations</div>
              <h2 style={{ fontSize: "clamp(32px, 8vw, 56px)", fontWeight: 300, color: text, margin: 0 }}>Wedding Events</h2>
            </motion.div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
              {events.map((event, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 40 }} 
                  whileInView={{ opacity: 1, y: 0 }} 
                  viewport={{ once: true }} 
                  transition={{ delay: i * 0.15, duration: 0.8 }}
                  style={{
                    background: `linear-gradient(145deg, ${subtle}30, ${bg}60)`,
                    backdropFilter: "blur(16px)", borderRadius: "24px", padding: "40px",
                    border: `1px solid ${muted}20`, borderTop: `1px solid ${muted}40`,
                    boxShadow: `0 20px 40px ${bg}80`
                  }}>
                  <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: `${muted}20`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "24px", color: muted }}>
                    {i + 1}
                  </div>
                  <h3 style={{ fontSize: "24px", fontWeight: 400, color: text, margin: "0 0 16px 0" }}>{event.name}</h3>
                  <div style={{ fontSize: "14px", color: `${text}CC`, lineHeight: 2, fontFamily: "'Outfit', sans-serif" }}>
                    {event.date && <div style={{ display: "flex", alignItems: "center", gap: "12px" }}><span style={{color: muted}}>📅</span> {new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</div>}
                    {event.time && <div style={{ display: "flex", alignItems: "center", gap: "12px" }}><span style={{color: muted}}>🕐</span> {event.time}</div>}
                    {event.venue && <div style={{ display: "flex", alignItems: "center", gap: "12px" }}><span style={{color: muted}}>📍</span> {event.venue}</div>}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ELEGANT DRESS CODE */}
      {events && events.some(e => e.dresscode) && (
        <section style={{ padding: "120px 24px", textAlign: "center", position: "relative", zIndex: 10 }}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}>
            <div style={{ fontSize: "11px", letterSpacing: "6px", color: muted, textTransform: "uppercase", marginBottom: "16px", fontFamily: "'Outfit', sans-serif" }}>What To Wear</div>
            <h2 style={{ fontSize: "clamp(32px, 8vw, 56px)", fontWeight: 300, color: text, margin: "0 0 56px 0" }}>Dress Code</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px", justifyContent: "center", maxWidth: "800px", margin: "0 auto" }}>
              {events.filter(e => e.dresscode).map((event, i) => (
                <div key={i} style={{ background: `${subtle}10`, borderRadius: "20px", padding: "32px", minWidth: "160px", flex: "1 1 160px", maxWidth: "240px", border: `1px solid ${muted}20` }}>
                  <div style={{ fontSize: "16px", fontWeight: 600, color: text, marginBottom: "8px" }}>{event.name}</div>
                  <div style={{ fontSize: "13px", color: muted, fontStyle: "italic", fontFamily: "'Outfit', sans-serif", lineHeight: 1.5 }}>{event.dresscode}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>
      )}

      {/* VENUE / MAPS */}
      <section style={{ padding: "120px 24px", textAlign: "center", position: "relative", zIndex: 10, background: `linear-gradient(0deg, ${subtle}20, ${bg}00)` }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}>
            <div style={{ fontSize: "11px", letterSpacing: "6px", color: muted, textTransform: "uppercase", marginBottom: "16px", fontFamily: "'Outfit', sans-serif" }}>The Venue</div>
            <h2 style={{ fontSize: "clamp(32px, 8vw, 56px)", fontWeight: 300, color: text, margin: "0 0 16px 0" }}>{venue || "Wedding Venue"}</h2>
            {venueCity && <div style={{ fontSize: "16px", color: muted, marginBottom: "48px", fontFamily: "'Outfit', sans-serif" }}>{venueCity}</div>}

            <div style={{ background: `linear-gradient(135deg, ${subtle}40, ${subtle}10)`, backdropFilter: "blur(20px)", borderRadius: "32px", padding: "48px", border: `1px solid ${muted}30`, boxShadow: `0 20px 40px ${bg}80` }}>
              <div style={{ fontSize: "56px", marginBottom: "24px" }}>📍</div>
              <div style={{ fontSize: "20px", fontWeight: 400, color: text, marginBottom: "12px" }}>{venue || "Wedding Venue"}</div>
              {venueCity && <div style={{ fontSize: "14px", color: muted, marginBottom: "32px", fontFamily: "'Outfit', sans-serif" }}>{venueCity}</div>}

              <a href={googleMapsLink || `https://maps.google.com/?q=${encodeURIComponent((venue || "") + " " + (venueCity || ""))}`} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", background: muted, color: bg, padding: "16px 36px", borderRadius: "50px", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", textDecoration: "none", fontWeight: 600, fontFamily: "'Outfit', sans-serif", transition: "all 0.3s ease" }}>
                Open in Maps
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CSS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@300;400;600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400&family=Montserrat:wght@200;300;400&family=Outfit:wght@200;300;400;500&family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap');
        .snow { position: absolute; width: 4px; height: 4px; background: white; border-radius: 50%; opacity: 0.5; animation: fall linear infinite; } @keyframes fall { 0% { transform: translateY(-100px); } 100% { transform: translateY(100vh); } }
      `}</style>
    </div>
  );
}
