"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import type { TemplateProps } from "@/templates/types";

// ═══════════════════════════════════════════════════════════
// Midnight Palace — Cinematic & Romantic Masterpiece
// Features: Falling gold dust, Starry night indigo background,
//           Sweeping gold cursive fonts, Orchestral music.
// ═══════════════════════════════════════════════════════════

/* ─── FALLING GOLD DUST ─── */
function GoldDust() {
  const [dust, setDust] = useState<{ id: number; left: string; duration: number; delay: number; size: number }[]>([]);

  useEffect(() => {
    // Generate 50 random glowing dust particles
    const newDust = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      left: \`\${Math.random() * 100}%\`,
      duration: 15 + Math.random() * 30, // Very slow fall
      delay: Math.random() * 15,
      size: 2 + Math.random() * 4,
    }));
    setDust(newDust);
  }, []);

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1, overflow: "hidden" }}>
      {dust.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{ y: -50, opacity: 0, x: 0 }}
          animate={{
            y: "110vh",
            opacity: [0, 0.8, 0.8, 0],
            x: Math.random() > 0.5 ? 50 : -50,
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            left: particle.left,
            width: \`\${particle.size}px\`,
            height: \`\${particle.size}px\`,
            background: "#FDE68A", // Soft gold
            borderRadius: "50%",
            boxShadow: "0 0 10px 2px rgba(253, 230, 138, 0.6)",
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
    // A dramatic, romantic cinematic orchestral track
    audioRef.current = new Audio("https://cdn.pixabay.com/download/audio/2021/08/25/audio_2d89772b1d.mp3?filename=cinematic-fairy-tale-story-main-8697.mp3");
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
        background: "rgba(253, 230, 138, 0.1)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(253, 230, 138, 0.3)",
        borderRadius: "50%",
        width: "50px",
        height: "50px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        cursor: "pointer",
        color: "#FDE68A",
        boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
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

export default function MidnightPalaceTemplate({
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

  const textGold = "#FDE68A";
  const textMuted = "rgba(255,255,255,0.6)";

  return (
    <div style={{ fontFamily: "'Cinzel', serif", color: "#FFFFFF", minHeight: "100vh", overflowX: "hidden", position: "relative" }}>
      
      {/* ═══ DEEP INDIGO STARRY BACKGROUND ═══ */}
      <div style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        background: "radial-gradient(ellipse at bottom, #1B2735 0%, #090A0F 100%)",
      }}>
        <div style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url('https://www.transparenttextures.com/patterns/stardust.png')",
          opacity: 0.3,
        }} />
      </div>

      <GoldDust />
      <MusicPlayer />

      <div style={{ position: "relative", zIndex: 10 }}>
        
        {/* ═══ ROMANTIC HERO ═══ */}
        <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "40px 24px", textAlign: "center" }}>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: mounted ? 1 : 0, y: mounted ? 0 : 20 }} transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
            style={{ fontSize: "14px", letterSpacing: "8px", color: textMuted, textTransform: "uppercase", marginBottom: "40px" }}
          >
            A Night to Remember
          </motion.div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", margin: "40px 0" }}>
            <motion.h1 
              initial={{ opacity: 0, filter: "blur(10px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ duration: 2.5, delay: 1, ease: "easeOut" }}
              style={{ fontFamily: "'Great Vibes', cursive", fontSize: "clamp(60px, 15vw, 140px)", fontWeight: 400, margin: 0, color: textGold, lineHeight: 1, textShadow: "0 0 40px rgba(253, 230, 138, 0.4)" }}
            >
              {brideName || "Bride"}
            </motion.h1>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 2, delay: 2, ease: "easeOut" }}
              style={{ fontSize: "30px", fontWeight: 300, fontStyle: "italic", color: textMuted, margin: "20px 0" }}
            >
              and
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, filter: "blur(10px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ duration: 2.5, delay: 1.5, ease: "easeOut" }}
              style={{ fontFamily: "'Great Vibes', cursive", fontSize: "clamp(60px, 15vw, 140px)", fontWeight: 400, margin: 0, color: textGold, lineHeight: 1, textShadow: "0 0 40px rgba(253, 230, 138, 0.4)" }}
            >
              {groomName || "Groom"}
            </motion.h1>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 2, delay: 3, ease: "easeOut" }}
            style={{ marginTop: "40px" }}
          >
            <div style={{ fontSize: "16px", letterSpacing: "4px", color: "#FFFFFF", textTransform: "uppercase", marginBottom: "16px" }}>
              Invite you to celebrate their union
            </div>
            <div style={{ fontSize: "18px", color: textGold, marginTop: "24px", letterSpacing: "2px" }}>
              {dateFormatted} <br/> {venueCity || "Wedding Venue"}
            </div>
          </motion.div>

        </section>

        {/* ═══ ELEGANT EVENTS ═══ */}
        {events && events.length > 0 && (
          <section style={{ padding: "100px 24px", textAlign: "center" }}>
            <div style={{ maxWidth: "800px", margin: "0 auto" }}>
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1.5, ease: "easeOut" }}>
                <h2 style={{ fontFamily: "'Great Vibes', cursive", fontSize: "clamp(40px, 10vw, 80px)", fontWeight: 400, margin: "0 0 80px 0", color: textGold, textShadow: "0 0 30px rgba(253, 230, 138, 0.3)" }}>
                  The Royal Itinerary
                </h2>
              </motion.div>

              <div style={{ display: "flex", flexDirection: "column", gap: "100px" }}>
                {events.map((event, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1.5, ease: "easeOut", delay: i * 0.2 }}
                    style={{ position: "relative" }}
                  >
                    {i > 0 && (
                      <div style={{ position: "absolute", top: "-50px", left: "50%", transform: "translateX(-50%)", width: "1px", height: "30px", background: "rgba(253, 230, 138, 0.3)" }} />
                    )}
                    
                    <h3 style={{ fontSize: "32px", fontWeight: 400, color: "#FFFFFF", margin: "0 0 20px 0", letterSpacing: "4px", textTransform: "uppercase" }}>{event.name}</h3>
                    
                    <div style={{ fontSize: "18px", color: textMuted, lineHeight: 2 }}>
                      {event.date && <div>{new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</div>}
                      {event.time && <div>{event.time}</div>}
                      {event.venue && <div style={{ marginTop: "12px", color: textGold, fontSize: "14px", textTransform: "uppercase", letterSpacing: "2px" }}>{event.venue}</div>}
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
            
            <div style={{ width: "60px", height: "1px", background: "rgba(253, 230, 138, 0.3)", margin: "0 auto 40px auto" }} />

            <h2 style={{ fontFamily: "'Great Vibes', cursive", fontSize: "clamp(40px, 8vw, 70px)", fontWeight: 400, margin: "0 0 24px 0", color: textGold }}>
              Join Us Under the Stars
            </h2>
            
            <div style={{ fontSize: "20px", color: textMuted, marginBottom: "80px", fontStyle: "italic", lineHeight: 1.8 }}>
              We look forward to sharing this magical<br/>evening with you.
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
                border: "1px solid rgba(253, 230, 138, 0.4)",
                color: textGold,
                padding: "20px 50px",
                fontSize: "14px",
                letterSpacing: "4px",
                textTransform: "uppercase",
                textDecoration: "none",
                transition: "all 0.5s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(253, 230, 138, 0.1)"; e.currentTarget.style.borderColor = "rgba(253, 230, 138, 1)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(253, 230, 138, 0.4)"; }}
            >
              Get Directions
            </a>
          </motion.div>
        </section>

      </div>

      {/* ═══ CSS ═══ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600&family=Great+Vibes&display=swap');
      `}</style>
    </div>
  );
}
