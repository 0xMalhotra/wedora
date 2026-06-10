"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, AnimatePresence } from "framer-motion";
import type { TemplateProps } from "@/templates/types";

// ═══════════════════════════════════════════════════════════
// Ethereal Ivory — Awwwards Interactive Masterpiece
// Features: Curtain Reveal, Sticky Horizontal Scroll, 
//           Magnetic Buttons, Heavy Scroll Parallax.
// ═══════════════════════════════════════════════════════════

/* ─── MAGNETIC BUTTON ─── */
function MagneticButton({ children, href }: { children: React.ReactNode; href?: string }) {
  const ref = useRef<HTMLAnchorElement | HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    
    // Magnetic pull strength
    x.set(distanceX * 0.3);
    y.set(distanceY * 0.3);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const style = {
    x: springX,
    y: springY,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
    background: "#1A1816",
    color: "#FDFCF8",
    padding: "16px 40px",
    fontSize: "12px",
    letterSpacing: "4px",
    textTransform: "uppercase" as const,
    textDecoration: "none",
    fontFamily: "'Outfit', sans-serif",
    borderRadius: "50px",
    cursor: "pointer",
    transition: "background 0.3s ease",
  };

  if (href) {
    return (
      <motion.a 
        ref={ref as any} href={href} target="_blank" rel="noopener noreferrer"
        onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}
        style={style}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.div 
      ref={ref as any}
      onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}
      style={style}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.div>
  );
}

/* ─── HORIZONTAL SCROLL TIMELINE ─── */
function HorizontalEvents({ events }: { events: any[] }) {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Smooth out the scroll progress
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 20 });
  const x = useTransform(smoothProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section ref={targetRef} style={{ position: "relative", height: "400vh", background: "#F4F1EA" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
        
        {/* Intro text that stays fixed on the left while cards scroll by */}
        <div style={{ position: "absolute", left: "5vw", top: "20vh", zIndex: 10 }}>
          <div style={{ fontSize: "12px", letterSpacing: "6px", color: "#8C837A", textTransform: "uppercase", fontFamily: "'Outfit', sans-serif", marginBottom: "16px" }}>The Celebration</div>
          <h2 style={{ fontSize: "clamp(40px, 8vw, 80px)", fontWeight: 300, margin: 0, color: "#1A1816", fontFamily: "'Cormorant Garamond', serif" }}>Itinerary</h2>
        </div>

        <motion.div style={{ x, display: "flex", gap: "60px", paddingLeft: "40vw", paddingRight: "20vw" }}>
          {events.map((event, i) => (
            <div key={i} style={{
              width: "400px",
              minWidth: "400px",
              height: "500px",
              background: "#FDFCF8",
              border: "1px solid rgba(26,24,22,0.1)",
              padding: "60px 40px",
              display: "flex",
              flexDirection: "column",
              boxShadow: "0 20px 40px rgba(0,0,0,0.03)",
              position: "relative",
            }}>
              <div style={{ fontSize: "12px", fontFamily: "'Outfit', sans-serif", letterSpacing: "4px", color: "rgba(26,24,22,0.3)", marginBottom: "auto" }}>
                CHAPTER 0{i + 1}
              </div>
              <div>
                <h3 style={{ fontSize: "36px", fontWeight: 400, color: "#1A1816", margin: "0 0 24px 0", fontFamily: "'Cormorant Garamond', serif" }}>{event.name}</h3>
                <div style={{ fontSize: "14px", color: "#8C837A", lineHeight: 2, fontFamily: "'Outfit', sans-serif" }}>
                  {event.date && <div style={{ color: "#1A1816", marginBottom: "8px" }}>{new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</div>}
                  {event.time && <div>Time: {event.time}</div>}
                  {event.venue && <div>Venue: {event.venue}</div>}
                </div>
                {event.dresscode && (
                  <div style={{ marginTop: "32px", paddingTop: "24px", borderTop: "1px solid rgba(26,24,22,0.05)", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "#1A1816", fontFamily: "'Outfit', sans-serif" }}>
                    Attire: <span style={{ fontStyle: "italic", color: "#8C837A" }}>{event.dresscode}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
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
  
  const [opened, setOpened] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const { scrollYProgress } = useScroll();
  
  // Parallax layers for Hero
  const yBride = useTransform(scrollYProgress, [0, 1], ["0vh", "-50vh"]);
  const yAmpersand = useTransform(scrollYProgress, [0, 1], ["0vh", "-20vh"]);
  const yGroom = useTransform(scrollYProgress, [0, 1], ["0vh", "-80vh"]);

  const textDark = "#1A1816";
  const textMuted = "#8C837A";

  if (!mounted) return null;

  return (
    <div style={{ fontFamily: "'Cormorant Garamond', serif", background: "#FDFCF8", color: textDark, minHeight: "100vh", overflowX: "hidden" }}>
      
      {/* ═══ TAP TO OPEN CURTAIN ═══ */}
      <AnimatePresence>
        {!opened && (
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "fixed", inset: 0, zIndex: 9999,
              display: "flex", justifyContent: "center", alignItems: "center",
              background: "#FDFCF8", cursor: "pointer",
            }}
            onClick={() => setOpened(true)}
          >
            <motion.div
              exit={{ scale: 1.5, opacity: 0, filter: "blur(20px)" }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              style={{ textAlign: "center" }}
            >
              <div style={{ fontSize: "12px", letterSpacing: "8px", color: textMuted, textTransform: "uppercase", fontFamily: "'Outfit', sans-serif", marginBottom: "32px" }}>
                You Are Invited
              </div>
              <MagneticButton>
                Tap to Open
              </MagneticButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ opacity: opened ? 1 : 0, transition: "opacity 0s", pointerEvents: opened ? "auto" : "none" }}>
        
        {/* ═══ MASSIVE PARALLAX HERO ═══ */}
        <section style={{ height: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", position: "relative", padding: "0 5vw" }}>
          <motion.div 
            initial={{ opacity: 0, y: 50 }} animate={opened ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: "relative", zIndex: 10, width: "100%" }}
          >
            <div style={{ display: "flex", flexDirection: "column" }}>
              <motion.h1 style={{ y: yBride, fontSize: "clamp(60px, 16vw, 200px)", fontWeight: 300, lineHeight: 0.8, margin: 0, color: textDark, alignSelf: "flex-start" }}>
                {brideName || "Bride"}
              </motion.h1>
              
              <motion.div style={{ y: yAmpersand, fontSize: "clamp(40px, 10vw, 100px)", fontWeight: 300, fontStyle: "italic", color: "rgba(26,24,22,0.2)", alignSelf: "center", margin: "20px 0" }}>
                &amp;
              </motion.div>

              <motion.h1 style={{ y: yGroom, fontSize: "clamp(60px, 16vw, 200px)", fontWeight: 300, lineHeight: 0.8, margin: 0, color: textDark, alignSelf: "flex-end" }}>
                {groomName || "Groom"}
              </motion.h1>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }} animate={opened ? { opacity: 1 } : {}} transition={{ duration: 1.5, delay: 1.5 }}
            style={{ position: "absolute", bottom: "5vh", left: "5vw", right: "5vw", display: "flex", justifyContent: "space-between", borderTop: "1px solid rgba(26,24,22,0.1)", paddingTop: "24px" }}
          >
            <div style={{ fontSize: "14px", letterSpacing: "4px", color: textDark, textTransform: "uppercase", fontFamily: "'Outfit', sans-serif" }}>
              {dateFormatted}
            </div>
            <div style={{ fontSize: "12px", letterSpacing: "2px", color: textMuted, fontFamily: "'Outfit', sans-serif" }}>
              {venueCity || "Wedding Venue"}
            </div>
          </motion.div>
        </section>

        {/* ═══ THE HORIZONTAL SCROLL TIMELINE ═══ */}
        {events && events.length > 0 && <HorizontalEvents events={events} />}

        {/* ═══ INTERACTIVE FOOTER & MAP ═══ */}
        <section style={{ padding: "200px 5vw", textAlign: "center", background: "#FDFCF8", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <motion.div 
            initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1 }}
          >
            <div style={{ fontSize: "12px", letterSpacing: "6px", color: textMuted, textTransform: "uppercase", fontFamily: "'Outfit', sans-serif", marginBottom: "24px" }}>Join Us</div>
            <h2 style={{ fontSize: "clamp(40px, 8vw, 100px)", fontWeight: 300, margin: "0 0 40px 0", color: textDark }}>{venue || "Wedding Venue"}</h2>
            
            <div style={{ marginTop: "40px" }}>
              <MagneticButton href={googleMapsLink || `https://maps.google.com/?q=${encodeURIComponent((venue || "") + " " + (venueCity || ""))}`}>
                Navigate via Google Maps
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </MagneticButton>
            </div>
          </motion.div>
        </section>

      </div>
    </div>
  );
}
