"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import type { TemplateProps } from "@/templates/types";

// ═══════════════════════════════════════════════════════════
// Floral Luxury — Cinematic & Romantic Masterpiece
// Features: Falling cherry blossoms, Blush pink watercolor gradient,
//           Thin elegant serifs, Acoustic guitar music.
// ═══════════════════════════════════════════════════════════

/* ─── FALLING CHERRY BLOSSOMS ─── */
function CherryBlossoms() {
  const [petals, setPetals] = useState<{ id: number; left: string; duration: number; delay: number; size: number }[]>([]);

  useEffect(() => {
    // Generate soft pink cherry blossom petals
    const newPetals = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: \`\${Math.random() * 100}%\`,
      duration: 15 + Math.random() * 25, 
      delay: Math.random() * 12,
      size: 10 + Math.random() * 15,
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
            opacity: [0, 0.8, 0.8, 0],
            rotate: [0, 200, 360],
            x: [0, Math.random() > 0.5 ? 50 : -50, 0],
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
            width: \`\${petal.size}px\`,
            height: \`\${petal.size}px\`,
            background: "rgba(252, 165, 165, 0.6)", // Soft pink (Tailwind red-300 equivalent)
            borderRadius: "50% 0 50% 50%", // Blossom petal shape
            filter: "blur(2px)",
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
    // Romantic acoustic guitar track
    audioRef.current = new Audio("https://cdn.pixabay.com/download/audio/2021/08/04/audio_0625c1539c.mp3?filename=acoustic-guitars-ambient-14532.mp3");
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
        background: "rgba(255, 255, 255, 0.4)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(252, 165, 165, 0.5)",
        borderRadius: "50%",
        width: "50px",
        height: "50px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        cursor: "pointer",
        color: "#9F1239", // Deep rose
        boxShadow: "0 4px 15px rgba(252, 165, 165, 0.3)",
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

export default function FloralLuxuryTemplate({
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

  const textRose = "#881337"; // Deep rose/burgundy
  const textMuted = "#9F1239"; // Softer rose

  return (
    <div style={{ fontFamily: "'Cormorant Garamond', serif", color: textRose, minHeight: "100vh", overflowX: "hidden", position: "relative" }}>
      
      {/* ═══ ETHEREAL BLUSH BACKGROUND ═══ */}
      <div style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        background: "linear-gradient(to bottom, #FFF1F2 0%, #FFE4E6 100%)", // Rose 50 to Rose 100
      }}>
        {/* Soft watercolor floral corner accents using radial gradients */}
        <div style={{
          position: "absolute",
          top: "-20%", left: "-10%",
          width: "70vw", height: "70vw",
          background: "radial-gradient(circle, rgba(254,205,211,0.6) 0%, transparent 70%)",
          filter: "blur(40px)",
        }} />
        <div style={{
          position: "absolute",
          bottom: "-20%", right: "-10%",
          width: "70vw", height: "70vw",
          background: "radial-gradient(circle, rgba(253,164,175,0.4) 0%, transparent 70%)",
          filter: "blur(40px)",
        }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url('https://www.transparenttextures.com/patterns/rice-paper-2.png')", opacity: 0.6 }} />
      </div>

      <CherryBlossoms />
      <MusicPlayer />

      <div style={{ position: "relative", zIndex: 10 }}>
        
        {/* ═══ ROMANTIC HERO ═══ */}
        <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "40px 24px", textAlign: "center" }}>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: mounted ? 1 : 0, y: mounted ? 0 : 20 }} transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
            style={{ fontSize: "12px", letterSpacing: "8px", color: textMuted, textTransform: "uppercase", marginBottom: "40px", fontWeight: 600 }}
          >
            A Celebration of Love
          </motion.div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", margin: "40px 0" }}>
            <motion.h1 
              initial={{ opacity: 0, filter: "blur(10px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ duration: 2.5, delay: 1, ease: "easeOut" }}
              style={{ fontFamily: "'Alex Brush', cursive", fontSize: "clamp(70px, 18vw, 160px)", fontWeight: 400, margin: 0, color: textRose, lineHeight: 1 }}
            >
              {brideName || "Bride"}
            </motion.h1>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 2, delay: 2, ease: "easeOut" }}
              style={{ fontSize: "36px", fontWeight: 300, fontStyle: "italic", color: textMuted, margin: "10px 0" }}
            >
              and
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, filter: "blur(10px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ duration: 2.5, delay: 1.5, ease: "easeOut" }}
              style={{ fontFamily: "'Alex Brush', cursive", fontSize: "clamp(70px, 18vw, 160px)", fontWeight: 400, margin: 0, color: textRose, lineHeight: 1 }}
            >
              {groomName || "Groom"}
            </motion.h1>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 2, delay: 3, ease: "easeOut" }}
            style={{ marginTop: "40px" }}
          >
            <div style={{ fontSize: "14px", color: textMuted, fontStyle: "italic", marginBottom: "20px", letterSpacing: "1px" }}>
              Joyfully invite you to their wedding
            </div>
            <div style={{ fontSize: "14px", letterSpacing: "4px", color: textRose, textTransform: "uppercase", marginTop: "24px", fontWeight: 600 }}>
              {dateFormatted} <br/> {venueCity || "Wedding Venue"}
            </div>
          </motion.div>

        </section>

        {/* ═══ ELEGANT EVENTS ═══ */}
        {events && events.length > 0 && (
          <section style={{ padding: "100px 24px", textAlign: "center" }}>
            <div style={{ maxWidth: "800px", margin: "0 auto" }}>
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1.5, ease: "easeOut" }}>
                <h2 style={{ fontFamily: "'Alex Brush', cursive", fontSize: "clamp(50px, 12vw, 100px)", fontWeight: 400, margin: "0 0 80px 0", color: textRose }}>
                  Events
                </h2>
              </motion.div>

              <div style={{ display: "flex", flexDirection: "column", gap: "80px" }}>
                {events.map((event, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1.5, ease: "easeOut", delay: i * 0.2 }}
                    style={{ position: "relative" }}
                  >
                    <h3 style={{ fontSize: "28px", fontWeight: 500, color: textRose, margin: "0 0 20px 0", letterSpacing: "2px", textTransform: "uppercase" }}>{event.name}</h3>
                    
                    <div style={{ fontSize: "16px", color: textMuted, lineHeight: 2, fontStyle: "italic" }}>
                      {event.date && <div>{new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</div>}
                      {event.time && <div>{event.time}</div>}
                      {event.venue && <div style={{ marginTop: "12px", color: textRose, fontSize: "12px", textTransform: "uppercase", letterSpacing: "3px", fontStyle: "normal", fontWeight: 600 }}>{event.venue}</div>}
                    </div>

                    {event.dresscode && (
                      <div style={{ marginTop: "24px", fontSize: "12px", letterSpacing: "3px", textTransform: "uppercase", color: textRose, fontWeight: 600 }}>
                        Attire: <span style={{ color: textMuted, fontWeight: 400 }}>{event.dresscode}</span>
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
            
            <h2 style={{ fontFamily: "'Alex Brush', cursive", fontSize: "clamp(50px, 10vw, 80px)", fontWeight: 400, margin: "0 0 24px 0", color: textRose }}>
              We Can't Wait
            </h2>
            
            <div style={{ fontSize: "18px", color: textMuted, marginBottom: "80px", fontStyle: "italic", lineHeight: 1.8 }}>
              To celebrate the beginning of our forever with you.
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
                border: \`1px solid \${textRose}\`,
                color: textRose,
                padding: "20px 50px",
                fontSize: "12px",
                letterSpacing: "4px",
                textTransform: "uppercase",
                textDecoration: "none",
                transition: "all 0.5s ease",
                fontWeight: 600,
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(136, 19, 55, 0.05)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
            >
              Get Directions
            </a>
          </motion.div>
        </section>

      </div>

      {/* ═══ CSS ═══ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Alex+Brush&display=swap');
      `}</style>
    </div>
  );
}
