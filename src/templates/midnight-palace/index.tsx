"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import type { TemplateProps } from "@/templates/types";

// ═══════════════════════════════════════════════════════════
// Midnight Palace — Opulent Dark Royal Wedding Invitation
// Features: Star particles, Scratch-to-reveal, Countdown,
//           Events Carousel, Venue+Maps, Dress Code, Parallax
// ═══════════════════════════════════════════════════════════

/* ─── Star Canvas Background ─── */
function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const stars = Array.from({ length: 150 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.5 + 0.5,
      alpha: Math.random(),
      speed: Math.random() * 0.02 + 0.005,
      direction: Math.random() > 0.5 ? 1 : -1,
    }));

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((star) => {
        star.alpha += star.speed * star.direction;
        if (star.alpha >= 1 || star.alpha <= 0.1) star.direction *= -1;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 108, ${star.alpha})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }} />;
}

/* ─── Scratch-to-Reveal (Gold Medallion Style) ─── */
function ScratchMedallion({ dateText }: { dateText: string }) {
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

    // Gold medallion overlay
    const grad = ctx.createRadialGradient(rect.width / 2, rect.height / 2, 0, rect.width / 2, rect.height / 2, rect.width / 2);
    grad.addColorStop(0, "#D4AF6C");
    grad.addColorStop(0.5, "#C49B4A");
    grad.addColorStop(1, "#A07830");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(rect.width / 2, rect.height / 2, rect.width / 2, 0, Math.PI * 2);
    ctx.fill();

    // Shimmer text
    ctx.fillStyle = "rgba(255,255,255,0.3)";
    ctx.font = "11px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("✨ Scratch ✨", rect.width / 2, rect.height / 2 + 4);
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
    ctx.arc(x, y, 18, 0, Math.PI * 2);
    ctx.fill();

    scratchPercent.current += 1;
    if (scratchPercent.current > 35) setIsRevealed(true);
  }, [isRevealed]);

  const handleMove = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!isScratching) return;
    const point = "touches" in e ? e.touches[0] : e;
    scratch(point.clientX, point.clientY);
  }, [isScratching, scratch]);

  return (
    <div style={{ position: "relative", width: "180px", height: "180px", margin: "0 auto" }}>
      {/* Date underneath */}
      <div style={{
        position: "absolute",
        inset: 0,
        borderRadius: "50%",
        background: "radial-gradient(circle, #1a1040 0%, #0d0a2a 100%)",
        border: "2px solid rgba(212,175,108,0.3)",
        display: "flex",
        flexDirection: "column" as const,
        alignItems: "center",
        justifyContent: "center",
      }}>
        <span style={{ fontSize: "10px", letterSpacing: "3px", color: "#D4AF6C", textTransform: "uppercase" as const }}>Save The Date</span>
        <div style={{ fontSize: "18px", fontWeight: 600, color: "#F0E6D0", marginTop: "6px", fontFamily: "'Cormorant Garamond', serif" }}>{dateText}</div>
        {isRevealed && <div style={{ fontSize: "16px", marginTop: "4px" }}>✨</div>}
      </div>

      {/* Scratch overlay */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          borderRadius: "50%",
          cursor: "grab",
          opacity: isRevealed ? 0 : 1,
          transition: "opacity 0.8s ease",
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

/* ─── Countdown (Glassmorphism) ─── */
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
    <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" as const }}>
      {[
        { label: "Days", value: time.days },
        { label: "Hours", value: time.hours },
        { label: "Min", value: time.minutes },
        { label: "Sec", value: time.seconds },
      ].map((u) => (
        <div key={u.label} style={{
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(12px)",
          borderRadius: "16px",
          padding: "20px 14px",
          minWidth: "68px",
          textAlign: "center",
          border: "1px solid rgba(212,175,108,0.15)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
        }}>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "32px", fontWeight: 700, color: "#D4AF6C", lineHeight: 1 }}>
            {u.value.toString().padStart(2, "0")}
          </div>
          <div style={{ fontSize: "9px", letterSpacing: "2px", color: "rgba(240,230,208,0.6)", textTransform: "uppercase" as const, marginTop: "6px" }}>
            {u.label}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Floating Gold Particles ─── */
function GoldParticles() {
  const [particles, setParticles] = useState<{id: number; left: string; delay: string; duration: string; size: string}[]>([]);
  useEffect(() => {
    setParticles(Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 10}s`,
      duration: `${10 + Math.random() * 8}s`,
      size: `${2 + Math.random() * 4}px`,
    })));
  }, []);

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 2, overflow: "hidden" }}>
      {particles.map((p) => (
        <div
          key={p.id}
          className="midnight-particle-rise"
          style={{
            position: "absolute",
            left: p.left,
            bottom: "-10px",
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(212,175,108,0.8), rgba(212,175,108,0))",
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
}

/* ─── Main Template ─── */
export default function MidnightPalaceTemplate({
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

  const bg = "#0B0820";
  const gold = "#D4AF6C";
  const ivory = "#F0E6D0";

  return (
    <div style={{ fontFamily: "'Cormorant Garamond', serif", background: bg, color: ivory, minHeight: "100vh", overflowX: "hidden" as const }}>
      <StarField />
      <GoldParticles />

      {/* ═══ HERO SECTION ═══ */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <div style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url('/templates/midnight-palace/hero-bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.4,
        }} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, transparent 0%, ${bg}80 60%, ${bg} 100%)` }} />

        <div style={{
          position: "relative",
          zIndex: 10,
          textAlign: "center",
          padding: "40px 24px",
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(40px)",
          transition: "all 1.5s cubic-bezier(0.16, 1, 0.3, 1)",
        }}>
          <div style={{ fontSize: "10px", letterSpacing: "6px", color: gold, textTransform: "uppercase" as const, marginBottom: "20px" }}>
            Request the Honour of Your Presence
          </div>

          <h1 style={{ fontSize: "clamp(44px, 12vw, 80px)", fontWeight: 300, lineHeight: 1.1, color: ivory, margin: 0, textShadow: `0 0 40px rgba(212,175,108,0.3)` }}>
            {groomName || "Groom"}
          </h1>
          <div style={{ fontSize: "24px", color: gold, margin: "10px 0", fontStyle: "italic" }}>✦</div>
          <h1 style={{ fontSize: "clamp(44px, 12vw, 80px)", fontWeight: 300, lineHeight: 1.1, color: ivory, margin: 0, textShadow: `0 0 40px rgba(212,175,108,0.3)` }}>
            {brideName || "Bride"}
          </h1>

          <div style={{ marginTop: "28px", fontSize: "13px", letterSpacing: "4px", color: gold, textTransform: "uppercase" as const }}>
            {dateFormatted}
          </div>
          <div style={{ marginTop: "6px", fontSize: "12px", color: `${ivory}99` }}>
            {venue || "Wedding Venue"}{venueCity ? ` · ${venueCity}` : ""}
          </div>

          <div className="midnight-bounce" style={{ marginTop: "52px", opacity: 0.4 }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={gold} strokeWidth="1.5"><path d="M12 5v14M5 12l7 7 7-7" /></svg>
          </div>
        </div>
      </section>

      {/* ═══ SCRATCH TO REVEAL ═══ */}
      <section style={{ padding: "80px 24px", textAlign: "center", position: "relative", zIndex: 5 }}>
        <div style={{ fontSize: "10px", letterSpacing: "4px", color: gold, textTransform: "uppercase" as const, marginBottom: "12px" }}>The Auspicious Date</div>
        <h2 style={{ fontSize: "clamp(28px, 6vw, 40px)", fontWeight: 300, color: ivory, margin: "0 0 36px 0" }}>Scratch to Reveal</h2>
        <ScratchMedallion dateText={`${dayNumber} ${monthName} ${yearStr}`} />
      </section>

      {/* ═══ COUNTDOWN ═══ */}
      <section style={{ padding: "80px 24px", textAlign: "center", position: "relative", zIndex: 5 }}>
        <div style={{ fontSize: "10px", letterSpacing: "4px", color: gold, textTransform: "uppercase" as const, marginBottom: "12px" }}>The Countdown Begins</div>
        <h2 style={{ fontSize: "clamp(28px, 6vw, 40px)", fontWeight: 300, color: ivory, margin: "0 0 40px 0" }}>Until the Grand Celebration</h2>
        <CountdownTimer targetDate={parsedDate} />
      </section>

      {/* ═══ EVENTS CAROUSEL ═══ */}
      {events && events.length > 0 && (
        <section style={{ padding: "80px 0", position: "relative", zIndex: 5 }}>
          <div style={{ textAlign: "center", marginBottom: "40px", padding: "0 24px" }}>
            <div style={{ fontSize: "10px", letterSpacing: "4px", color: gold, textTransform: "uppercase" as const, marginBottom: "12px" }}>Royal Celebrations</div>
            <h2 style={{ fontSize: "clamp(28px, 6vw, 40px)", fontWeight: 300, color: ivory, margin: 0 }}>Wedding Events</h2>
          </div>

          {/* Horizontal scroll */}
          <div style={{ overflowX: "auto" as const, padding: "0 24px 20px", WebkitOverflowScrolling: "touch" as any }}>
            <div style={{ display: "flex", gap: "16px", minWidth: "max-content" }}>
              {events.map((event, i) => {
                const accents = ["#E8A87C", "#D4AF6C", "#C49B4A", "#B88B5A", "#A07830"];
                const accent = accents[i % accents.length];
                return (
                  <div key={i} style={{
                    background: "rgba(255,255,255,0.04)",
                    backdropFilter: "blur(12px)",
                    borderRadius: "20px",
                    padding: "28px 24px",
                    minWidth: "240px",
                    maxWidth: "280px",
                    border: `1px solid ${accent}30`,
                    boxShadow: `0 4px 24px rgba(0,0,0,0.3)`,
                    flex: "0 0 auto",
                  }}>
                    <div style={{ width: "40px", height: "3px", background: accent, borderRadius: "2px", marginBottom: "16px" }} />
                    <h3 style={{ fontSize: "22px", fontWeight: 600, color: ivory, margin: "0 0 12px 0" }}>{event.name}</h3>
                    {event.date && <div style={{ fontSize: "13px", color: `${ivory}99`, marginBottom: "4px" }}>📅 {new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "long" })}</div>}
                    {event.time && <div style={{ fontSize: "13px", color: `${ivory}80`, marginBottom: "4px" }}>🕐 {event.time}</div>}
                    {event.venue && <div style={{ fontSize: "13px", color: `${ivory}80`, marginBottom: "12px" }}>📍 {event.venue}</div>}
                    {event.dresscode && (
                      <div style={{
                        display: "inline-block",
                        background: `${accent}20`,
                        border: `1px solid ${accent}40`,
                        padding: "4px 12px",
                        borderRadius: "20px",
                        fontSize: "10px",
                        letterSpacing: "2px",
                        color: accent,
                        textTransform: "uppercase" as const,
                        fontWeight: 600,
                      }}>
                        👗 {event.dresscode}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ═══ DRESS CODE ═══ */}
      {events && events.some(e => e.dresscode) && (
        <section style={{ padding: "80px 24px", textAlign: "center", position: "relative", zIndex: 5 }}>
          <div style={{ fontSize: "10px", letterSpacing: "4px", color: gold, textTransform: "uppercase" as const, marginBottom: "12px" }}>Attire Guide</div>
          <h2 style={{ fontSize: "clamp(28px, 6vw, 40px)", fontWeight: 300, color: ivory, margin: "0 0 40px 0" }}>Dress Code</h2>
          <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "16px", justifyContent: "center", maxWidth: "600px", margin: "0 auto" }}>
            {events.filter(e => e.dresscode).map((event, i) => (
              <div key={i} style={{
                background: "rgba(255,255,255,0.04)",
                backdropFilter: "blur(12px)",
                borderRadius: "16px",
                padding: "24px",
                minWidth: "130px",
                flex: "1 1 130px",
                maxWidth: "180px",
                border: "1px solid rgba(212,175,108,0.1)",
              }}>
                <div style={{ fontSize: "28px", marginBottom: "8px" }}>
                  {event.name.toLowerCase().includes("mehendi") ? "🌿" :
                   event.name.toLowerCase().includes("sangeet") ? "🎶" :
                   event.name.toLowerCase().includes("wedding") ? "👑" :
                   event.name.toLowerCase().includes("reception") ? "🥂" : "✨"}
                </div>
                <div style={{ fontSize: "14px", fontWeight: 600, color: ivory, marginBottom: "4px" }}>{event.name}</div>
                <div style={{ fontSize: "12px", color: gold, fontStyle: "italic" }}>{event.dresscode}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ═══ VENUE ═══ */}
      <section style={{ padding: "80px 24px", textAlign: "center", position: "relative", zIndex: 5 }}>
        <div style={{ maxWidth: "500px", margin: "0 auto" }}>
          <div style={{ fontSize: "10px", letterSpacing: "4px", color: gold, textTransform: "uppercase" as const, marginBottom: "12px" }}>The Venue</div>
          <h2 style={{ fontSize: "clamp(28px, 6vw, 40px)", fontWeight: 300, color: ivory, margin: "0 0 12px 0" }}>{venue || "Wedding Venue"}</h2>
          {venueCity && <div style={{ fontSize: "14px", color: `${ivory}80`, marginBottom: "32px" }}>{venueCity}</div>}

          <div style={{
            background: "rgba(255,255,255,0.04)",
            backdropFilter: "blur(12px)",
            borderRadius: "20px",
            padding: "32px",
            border: "1px solid rgba(212,175,108,0.12)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
          }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🏛️</div>
            <div style={{ fontSize: "16px", fontWeight: 600, color: ivory, marginBottom: "8px" }}>{venue || "Wedding Venue"}</div>
            {venueCity && <div style={{ fontSize: "13px", color: `${ivory}66`, marginBottom: "24px" }}>{venueCity}</div>}

            <a
              href={googleMapsLink || `https://maps.google.com/?q=${encodeURIComponent((venue || "") + " " + (venueCity || ""))}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: `linear-gradient(135deg, ${gold}, #A07830)`,
                color: bg,
                padding: "12px 28px",
                borderRadius: "50px",
                fontSize: "12px",
                letterSpacing: "2px",
                textTransform: "uppercase" as const,
                textDecoration: "none",
                fontWeight: 700,
                boxShadow: "0 4px 20px rgba(212,175,108,0.3)",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              Navigate
            </a>
          </div>
        </div>
      </section>

      {/* ═══ FAMILY BLESSINGS ═══ */}
      <section style={{ padding: "80px 24px", textAlign: "center", position: "relative", zIndex: 5 }}>
        <div style={{ maxWidth: "500px", margin: "0 auto" }}>
          <div style={{ fontSize: "10px", letterSpacing: "4px", color: gold, textTransform: "uppercase" as const, marginBottom: "12px" }}>With Blessings Of</div>
          <h2 style={{ fontSize: "clamp(28px, 6vw, 40px)", fontWeight: 300, color: ivory, margin: "0 0 40px 0" }}>Our Beloved Families</h2>

          <div style={{ display: "flex", flexDirection: "column" as const, gap: "24px" }}>
            {groomParentsNames && (
              <div style={{
                background: "rgba(255,255,255,0.03)",
                borderRadius: "16px",
                padding: "24px",
                border: "1px solid rgba(212,175,108,0.1)",
              }}>
                <div style={{ fontSize: "12px", color: `${ivory}66`, letterSpacing: "2px", textTransform: "uppercase" as const, marginBottom: "8px" }}>Groom&apos;s Family</div>
                <div style={{ fontSize: "18px", fontWeight: 500, color: ivory }}>{groomParentsNames}</div>
              </div>
            )}
            {brideParentsNames && (
              <div style={{
                background: "rgba(255,255,255,0.03)",
                borderRadius: "16px",
                padding: "24px",
                border: "1px solid rgba(212,175,108,0.1)",
              }}>
                <div style={{ fontSize: "12px", color: `${ivory}66`, letterSpacing: "2px", textTransform: "uppercase" as const, marginBottom: "8px" }}>Bride&apos;s Family</div>
                <div style={{ fontSize: "18px", fontWeight: 500, color: ivory }}>{brideParentsNames}</div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ═══ RSVP / FOOTER ═══ */}
      <section style={{ padding: "80px 24px", textAlign: "center", position: "relative", zIndex: 5 }}>
        <div style={{ maxWidth: "400px", margin: "0 auto" }}>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>🕊️</div>
          <h2 style={{ fontSize: "clamp(28px, 6vw, 40px)", fontWeight: 300, color: ivory, margin: "0 0 16px 0" }}>
            We Await Your<br />Gracious Presence
          </h2>
          <p style={{ fontSize: "14px", color: `${ivory}80`, lineHeight: 1.6, marginBottom: "32px" }}>
            Your presence will add splendour to our celebration. We humbly request the honour of your company.
          </p>

          <div style={{ marginTop: "48px", fontSize: "13px", color: `${ivory}30` }}>
            Crafted with ✦ by Wedora
          </div>
        </div>
      </section>

      {/* ═══ CSS Animations ═══ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&display=swap');

        @keyframes midnight-particle-rise {
          0% { transform: translateY(0) scale(0); opacity: 0; }
          10% { opacity: 0.8; transform: scale(1); }
          90% { opacity: 0.3; }
          100% { transform: translateY(-100vh) scale(0.5); opacity: 0; }
        }
        .midnight-particle-rise { animation: midnight-particle-rise linear infinite; }

        @keyframes midnight-bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }
        .midnight-bounce { animation: midnight-bounce 2s infinite; }
      `}</style>
    </div>
  );
}
