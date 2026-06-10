"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { TemplateProps } from "@/templates/types";

// ═══════════════════════════════════════════════════════════
// Ethereal Ivory — Cinematic & Romantic Masterpiece
// Features: Falling petals/sparkles, Sweeping cursive fonts, 
//           Romantic music player, Soft elegant fade-ins.
// ═══════════════════════════════════════════════════════════

/* ─── FALLING PETALS / SPARKLES ─── */
function FallingPetals() {
  const [petals, setPetals] = useState<{ id: number; left: string; duration: number; delay: number }[]>([]);

  useEffect(() => {
    // Generate 30 random petals
    const newPetals = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: \`\${Math.random() * 100}%\`,
      duration: 10 + Math.random() * 20, // 10s to 30s fall time
      delay: Math.random() * 10,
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
            rotate: 360,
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
            width: "8px",
            height: "12px",
            background: "rgba(255, 255, 255, 0.6)",
            borderRadius: "50% 0 50% 0",
            filter: "blur(1px)",
            boxShadow: "0 0 10px rgba(255,255,255,0.4)",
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
    // A beautiful royalty-free romantic piano track
    audioRef.current = new Audio("https://cdn.pixabay.com/download/audio/2022/03/10/audio_517a26ebce.mp3?filename=romantic-piano-101140.mp3");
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
        background: "rgba(255, 255, 255, 0.2)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(255,255,255,0.5)",
        borderRadius: "50%",
        width: "50px",
        height: "50px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        cursor: "pointer",
        color: "#6b5b56",
        boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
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
  
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const textDark = "#544641"; // Warm dark taupe/brown for romance
  const textMuted = "#9a8c87"; // Soft muted taupe

  return (
    <div style={{ fontFamily: "'Cormorant Garamond', serif", color: textDark, minHeight: "100vh", overflowX: "hidden", position: "relative" }}>
      
      {/* ═══ CINEMATIC BACKGROUND ═══ */}
      <div style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        // Ethereal soft peach/ivory gradient
        background: "linear-gradient(135deg, #fdfbf7 0%, #f7ece6 50%, #f0e4df 100%)",
      }}>
        {/* Subtle floral/silk overlay texture using CSS noise and radial gradients */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at 50% 0%, rgba(255,255,255,0.8) 0%, transparent 70%)",
        }} />
        <div style={{
          position: "absolute",
          inset: 0,
          opacity: 0.3,
          backgroundImage: "url('https://www.transparenttextures.com/patterns/cream-paper.png')", // Elegant paper texture
        }} />
      </div>

      <FallingPetals />
      <MusicPlayer />

      <div style={{ position: "relative", zIndex: 10 }}>
        
        {/* ═══ ROMANTIC HERO ═══ */}
        <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "40px 24px", textAlign: "center" }}>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: mounted ? 1 : 0, y: mounted ? 0 : 20 }} transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
            style={{ fontSize: "12px", letterSpacing: "6px", color: textMuted, textTransform: "uppercase", fontFamily: "'Montserrat', sans-serif", marginBottom: "40px" }}
          >
            Together with their families
          </motion.div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", margin: "40px 0" }}>
            <motion.h1 
              initial={{ opacity: 0, filter: "blur(10px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ duration: 2.5, delay: 1, ease: "easeOut" }}
              style={{ fontFamily: "'Great Vibes', cursive", fontSize: "clamp(60px, 15vw, 120px)", fontWeight: 400, margin: 0, color: "#6b5b56", lineHeight: 1 }}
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
              style={{ fontFamily: "'Great Vibes', cursive", fontSize: "clamp(60px, 15vw, 120px)", fontWeight: 400, margin: 0, color: "#6b5b56", lineHeight: 1 }}
            >
              {groomName || "Groom"}
            </motion.h1>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 2, delay: 3, ease: "easeOut" }}
            style={{ marginTop: "40px" }}
          >
            <div style={{ fontSize: "14px", letterSpacing: "4px", color: textDark, textTransform: "uppercase", fontFamily: "'Montserrat', sans-serif", marginBottom: "16px" }}>
              Invite you to celebrate their wedding
            </div>
            <div style={{ fontSize: "16px", color: textMuted, fontStyle: "italic", marginTop: "24px", letterSpacing: "1px" }}>
              {dateFormatted} <br/> {venueCity || "Wedding Venue"}
            </div>
          </motion.div>

        </section>

        {/* ═══ ELEGANT EVENTS ═══ */}
        {events && events.length > 0 && (
          <section style={{ padding: "100px 24px", textAlign: "center" }}>
            <div style={{ maxWidth: "800px", margin: "0 auto" }}>
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1.5, ease: "easeOut" }}>
                <h2 style={{ fontFamily: "'Great Vibes', cursive", fontSize: "clamp(40px, 10vw, 80px)", fontWeight: 400, margin: "0 0 60px 0", color: "#6b5b56" }}>
                  The Celebrations
                </h2>
              </motion.div>

              <div style={{ display: "flex", flexDirection: "column", gap: "80px" }}>
                {events.map((event, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1.5, ease: "easeOut", delay: i * 0.2 }}
                    style={{ position: "relative" }}
                  >
                    {/* Decorative elegant divider */}
                    {i > 0 && (
                      <div style={{ position: "absolute", top: "-40px", left: "50%", transform: "translateX(-50%)", width: "40px", height: "1px", background: "rgba(107, 91, 86, 0.2)" }} />
                    )}
                    
                    <h3 style={{ fontSize: "28px", fontWeight: 400, color: textDark, margin: "0 0 16px 0", letterSpacing: "2px", textTransform: "uppercase" }}>{event.name}</h3>
                    
                    <div style={{ fontSize: "16px", color: textMuted, lineHeight: 2, fontStyle: "italic" }}>
                      {event.date && <div>{new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</div>}
                      {event.time && <div>{event.time}</div>}
                      {event.venue && <div style={{ marginTop: "12px", fontFamily: "'Montserrat', sans-serif", fontSize: "12px", textTransform: "uppercase", letterSpacing: "2px", fontStyle: "normal" }}>{event.venue}</div>}
                    </div>

                    {event.dresscode && (
                      <div style={{ marginTop: "24px", fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", color: textDark, fontFamily: "'Montserrat', sans-serif" }}>
                        Attire: <span style={{ color: textMuted }}>{event.dresscode}</span>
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
            
            <div style={{ width: "1px", height: "80px", background: "rgba(107, 91, 86, 0.2)", margin: "0 auto 40px auto" }} />

            <h2 style={{ fontFamily: "'Great Vibes', cursive", fontSize: "clamp(40px, 8vw, 60px)", fontWeight: 400, margin: "0 0 24px 0", color: "#6b5b56" }}>
              Join Us in Celebration
            </h2>
            
            <div style={{ fontSize: "18px", color: textMuted, marginBottom: "60px", fontStyle: "italic", lineHeight: 1.8 }}>
              We look forward to sharing this magical<br/>moment with you.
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
                border: "1px solid rgba(107, 91, 86, 0.4)",
                color: textDark,
                padding: "16px 40px",
                fontSize: "11px",
                letterSpacing: "4px",
                textTransform: "uppercase",
                textDecoration: "none",
                fontFamily: "'Montserrat', sans-serif",
                transition: "all 0.5s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(107, 91, 86, 0.05)"; e.currentTarget.style.borderColor = "rgba(107, 91, 86, 0.8)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(107, 91, 86, 0.4)"; }}
            >
              Get Directions
            </a>
          </motion.div>
        </section>

      </div>

      {/* ═══ CSS ═══ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Great+Vibes&family=Montserrat:wght@300;400;500&display=swap');
      `}</style>
    </div>
  );
}
