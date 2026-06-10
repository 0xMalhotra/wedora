"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import type { TemplateProps } from "@/templates/types";

// ═══════════════════════════════════════════════════════════
// Royal Mandala — Cinematic & Romantic Masterpiece
// Features: Spinning gold mandala, Falling marigold petals,
//           Rich crimson background, Traditional flute music.
// ═══════════════════════════════════════════════════════════

/* ─── FALLING MARIGOLD PETALS ─── */
function MarigoldPetals() {
  const [petals, setPetals] = useState<{ id: number; left: string; duration: number; delay: number; color: string }[]>([]);

  useEffect(() => {
    const colors = ["#F59E0B", "#FBBF24", "#D97706"]; // Marigold colors: orange, golden yellow, deep amber
    const newPetals = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: \`\${Math.random() * 100}%\`,
      duration: 12 + Math.random() * 20, 
      delay: Math.random() * 10,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    setPetals(newPetals);
  }, []);

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1, overflow: "hidden" }}>
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{ y: -50, opacity: 0, rotate: 0 }}
          animate={{
            y: "110vh",
            opacity: [0, 0.9, 0.9, 0],
            rotate: [0, 180, 360],
            x: [0, 30, -30, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            left: petal.left,
            width: "12px",
            height: "15px",
            background: petal.color,
            borderRadius: "50% 0 50% 0", // Petal shape
            filter: "blur(1px)",
            boxShadow: \`0 0 10px \${petal.color}\`,
          }}
        />
      ))}
    </div>
  );
}

/* ─── AUDIO PLAYER ─── */
function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Beautiful romantic Bansuri (Indian Flute) / traditional instrumental
    audioRef.current = new Audio("https://cdn.pixabay.com/download/audio/2022/11/24/audio_911db6ab9b.mp3?filename=indian-classical-flute-126244.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Audio play failed", e));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2, duration: 1 }}
      onClick={togglePlay}
      style={{
        position: "fixed",
        bottom: "30px",
        right: "30px",
        zIndex: 99,
        background: "rgba(251, 191, 36, 0.15)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(251, 191, 36, 0.4)",
        borderRadius: "50%",
        width: "50px",
        height: "50px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        cursor: "pointer",
        color: "#FBBF24",
        boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
      }}
    >
      {isPlaying ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zm8 0h4v16h-4z"/></svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{ marginLeft: "4px" }}><path d="M8 5v14l11-7z"/></svg>
      )}
    </motion.button>
  );
}

export default function RoyalMandalaTemplate({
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

  const textGold = "#FBBF24";
  const textMuted = "#FCA5A5"; // Soft red/pink tone

  return (
    <div style={{ fontFamily: "'Playfair Display', serif", color: "#FFFFFF", minHeight: "100vh", overflowX: "hidden", position: "relative" }}>
      
      {/* ═══ RICH CRIMSON BACKGROUND WITH MANDALA ═══ */}
      <div style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        background: "linear-gradient(to bottom, #3E0C15 0%, #22060A 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}>
        {/* Giant Rotating Mandala SVG */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
          style={{ position: "absolute", opacity: 0.1 }}
        >
          <svg width="1200" height="1200" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 0 C60 40 90 40 100 50 C90 60 60 60 50 100 C40 60 10 60 0 50 C10 40 40 40 50 0 Z" fill="#FBBF24" />
            <path d="M50 10 C55 35 75 45 90 50 C75 55 55 65 50 90 C45 65 25 55 10 50 C25 45 45 35 50 10 Z" fill="#D97706" />
            <circle cx="50" cy="50" r="30" stroke="#FBBF24" strokeWidth="0.5" />
            <circle cx="50" cy="50" r="20" stroke="#FBBF24" strokeWidth="0.5" strokeDasharray="2 2" />
          </svg>
        </motion.div>
        
        {/* Subtle noise texture */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url('https://www.transparenttextures.com/patterns/black-paper.png')", opacity: 0.4 }} />
      </div>

      <MarigoldPetals />
      <MusicPlayer />

      <div style={{ position: "relative", zIndex: 10 }}>
        
        {/* ═══ ROMANTIC HERO ═══ */}
        <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "40px 24px", textAlign: "center" }}>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: mounted ? 1 : 0, y: mounted ? 0 : 20 }} transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
            style={{ fontSize: "14px", letterSpacing: "8px", color: textGold, textTransform: "uppercase", marginBottom: "40px" }}
          >
            The Auspicious Union Of
          </motion.div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", margin: "40px 0" }}>
            <motion.h1 
              initial={{ opacity: 0, filter: "blur(10px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ duration: 2.5, delay: 1, ease: "easeOut" }}
              style={{ fontFamily: "'Great Vibes', cursive", fontSize: "clamp(60px, 15vw, 140px)", fontWeight: 400, margin: 0, color: "#FFFFFF", lineHeight: 1 }}
            >
              {brideName || "Bride"}
            </motion.h1>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 2, delay: 2, ease: "easeOut" }}
              style={{ fontSize: "40px", fontWeight: 300, color: textGold, margin: "20px 0" }}
            >
              &amp;
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, filter: "blur(10px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ duration: 2.5, delay: 1.5, ease: "easeOut" }}
              style={{ fontFamily: "'Great Vibes', cursive", fontSize: "clamp(60px, 15vw, 140px)", fontWeight: 400, margin: 0, color: "#FFFFFF", lineHeight: 1 }}
            >
              {groomName || "Groom"}
            </motion.h1>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 2, delay: 3, ease: "easeOut" }}
            style={{ marginTop: "40px" }}
          >
            <div style={{ fontSize: "16px", color: textMuted, fontStyle: "italic", marginBottom: "16px", letterSpacing: "1px" }}>
              Invite you to share in their joy and celebrations
            </div>
            <div style={{ fontSize: "16px", letterSpacing: "4px", color: textGold, textTransform: "uppercase", marginTop: "24px" }}>
              {dateFormatted} <br/> {venueCity || "Wedding Venue"}
            </div>
          </motion.div>

        </section>

        {/* ═══ ELEGANT EVENTS ═══ */}
        {events && events.length > 0 && (
          <section style={{ padding: "100px 24px", textAlign: "center" }}>
            <div style={{ maxWidth: "800px", margin: "0 auto" }}>
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1.5, ease: "easeOut" }}>
                <h2 style={{ fontFamily: "'Great Vibes', cursive", fontSize: "clamp(50px, 12vw, 90px)", fontWeight: 400, margin: "0 0 80px 0", color: textGold }}>
                  Festivities
                </h2>
              </motion.div>

              <div style={{ display: "flex", flexDirection: "column", gap: "100px" }}>
                {events.map((event, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1.5, ease: "easeOut", delay: i * 0.2 }}
                    style={{ position: "relative" }}
                  >
                    {/* Decorative gold diamond divider */}
                    {i > 0 && (
                      <div style={{ position: "absolute", top: "-50px", left: "50%", transform: "translateX(-50%) rotate(45deg)", width: "12px", height: "12px", border: \`1px solid \${textGold}\` }} />
                    )}
                    
                    <h3 style={{ fontSize: "32px", fontWeight: 400, color: "#FFFFFF", margin: "0 0 20px 0", letterSpacing: "4px", textTransform: "uppercase" }}>{event.name}</h3>
                    
                    <div style={{ fontSize: "18px", color: textMuted, lineHeight: 2, fontStyle: "italic" }}>
                      {event.date && <div>{new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</div>}
                      {event.time && <div>{event.time}</div>}
                      {event.venue && <div style={{ marginTop: "12px", color: textGold, fontSize: "14px", textTransform: "uppercase", letterSpacing: "2px", fontStyle: "normal" }}>{event.venue}</div>}
                    </div>

                    {event.dresscode && (
                      <div style={{ marginTop: "24px", fontSize: "12px", letterSpacing: "3px", textTransform: "uppercase", color: "#FFFFFF" }}>
                        Attire: <span style={{ color: textGold }}>{event.dresscode}</span>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ═══ ROMANTIC CONCLUSION & MAP ═══ */}
        <section style={{ padding: "100px 24px 150px 24px", textAlign: "center" }}>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1.5, ease: "easeOut" }} style={{ maxWidth: "800px", margin: "0 auto" }}>
            
            <div style={{ width: "80px", height: "1px", background: textGold, margin: "0 auto 40px auto" }} />

            <h2 style={{ fontFamily: "'Great Vibes', cursive", fontSize: "clamp(40px, 8vw, 70px)", fontWeight: 400, margin: "0 0 24px 0", color: "#FFFFFF" }}>
              With Love & Blessings
            </h2>
            
            <div style={{ fontSize: "20px", color: textMuted, marginBottom: "80px", fontStyle: "italic", lineHeight: 1.8 }}>
              Your presence will make our celebration complete.
            </div>

            <a
              href={googleMapsLink || `https://maps.google.com/?q=${encodeURIComponent((venue || "") + " " + (venueCity || ""))}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                background: "transparent",
                border: \`1px solid \${textGold}\`,
                color: textGold,
                padding: "20px 50px",
                fontSize: "14px",
                letterSpacing: "4px",
                textTransform: "uppercase",
                textDecoration: "none",
                transition: "all 0.5s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(251, 191, 36, 0.1)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
            >
              Get Directions
            </a>
          </motion.div>
        </section>

      </div>

      {/* ═══ CSS ═══ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Great+Vibes&display=swap');
      `}</style>
    </div>
  );
}
