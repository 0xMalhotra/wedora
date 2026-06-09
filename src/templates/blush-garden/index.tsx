"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import type { TemplateProps } from "@/templates/types";

// ═══════════════════════════════════════════════════════════
// Blush Garden — Romantic Pastel Garden Wedding Invitation
// Features: Scratch-to-reveal, Countdown, Venue+Maps,
//           Dress Code, Events Timeline, Floating Petals
// ═══════════════════════════════════════════════════════════

/* ─── Scratch-to-Reveal Canvas Component ─── */
function ScratchToReveal({ dateText }: { dateText: string }) {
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

    // Draw golden overlay
    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, "#D4A574");
    grad.addColorStop(0.5, "#C9956B");
    grad.addColorStop(1, "#B8845A");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Add shimmer text
    ctx.fillStyle = "rgba(255,255,255,0.25)";
    ctx.font = `${12}px sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText("✨ Scratch to reveal ✨", rect.width / 2, rect.height / 2 + 4);
  }, []);

  const scratch = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const dpr = window.devicePixelRatio || 1;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.fill();

    // Check scratch progress
    scratchPercent.current += 0.8;
    if (scratchPercent.current > 40) {
      setIsRevealed(true);
    }
  }, [isRevealed]);

  const handleMove = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!isScratching) return;
    const point = "touches" in e ? e.touches[0] : e;
    scratch(point.clientX, point.clientY);
  }, [isScratching, scratch]);

  return (
    <div style={{ position: "relative", display: "inline-block", borderRadius: "16px", overflow: "hidden", boxShadow: "0 8px 32px rgba(180,130,100,0.2)" }}>
      {/* Date underneath */}
      <div style={{
        padding: "24px 48px",
        background: "linear-gradient(135deg, #FFF5EE, #FDE8D8)",
        textAlign: "center",
        fontFamily: "'Cormorant Garamond', serif",
      }}>
        <span style={{ fontSize: "12px", letterSpacing: "3px", color: "#B8845A", textTransform: "uppercase" as const }}>Save The Date</span>
        <div style={{ fontSize: "28px", fontWeight: 600, color: "#5C3D2E", marginTop: "8px" }}>{dateText}</div>
        {isRevealed && <div style={{ fontSize: "20px", marginTop: "4px" }}>🎉</div>}
      </div>

      {/* Scratch canvas overlay */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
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

/* ─── Countdown Component ─── */
function CountdownTimer({ targetDate }: { targetDate: Date }) {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const update = () => {
      const now = new Date().getTime();
      const diff = targetDate.getTime() - now;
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

  const units = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ];

  return (
    <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" as const }}>
      {units.map((u) => (
        <div key={u.label} style={{
          background: "rgba(255,255,255,0.7)",
          backdropFilter: "blur(10px)",
          borderRadius: "16px",
          padding: "20px 16px",
          minWidth: "72px",
          textAlign: "center",
          border: "1px solid rgba(200,160,120,0.2)",
          boxShadow: "0 4px 16px rgba(180,130,100,0.1)",
        }}>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "32px", fontWeight: 700, color: "#5C3D2E", lineHeight: 1 }}>
            {u.value.toString().padStart(2, "0")}
          </div>
          <div style={{ fontSize: "9px", letterSpacing: "2px", color: "#B8845A", textTransform: "uppercase" as const, marginTop: "6px" }}>
            {u.label}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Floating Petals Component ─── */
function FloatingPetals() {
  const [petals, setPetals] = useState<{id: number; left: string; delay: string; duration: string; size: string; opacity: number}[]>([]);

  useEffect(() => {
    setPetals(
      Array.from({ length: 15 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 8}s`,
        duration: `${8 + Math.random() * 6}s`,
        size: `${8 + Math.random() * 12}px`,
        opacity: 0.3 + Math.random() * 0.4,
      }))
    );
  }, []);

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 50, overflow: "hidden" }}>
      {petals.map((p) => (
        <div
          key={p.id}
          className="blush-petal-fall"
          style={{
            position: "absolute",
            left: p.left,
            top: "-20px",
            width: p.size,
            height: p.size,
            borderRadius: "50% 0 50% 0",
            background: `linear-gradient(135deg, rgba(220,170,160,${p.opacity}), rgba(200,150,140,${p.opacity}))`,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
}

/* ─── Main Template ─── */
export default function BlushGardenTemplate({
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

  return (
    <div style={{ fontFamily: "'Cormorant Garamond', serif", background: "#FDF8F4", color: "#5C3D2E", minHeight: "100vh", overflowX: "hidden" as const }}>
      <FloatingPetals />

      {/* ═══ HERO SECTION ═══ */}
      <section style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}>
        {/* Background image */}
        <div style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url('/templates/blush-garden/hero-bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(1.05) saturate(0.9)",
        }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(253,248,244,0.3) 0%, rgba(253,248,244,0.7) 50%, rgba(253,248,244,0.9) 100%)" }} />

        {/* Content */}
        <div style={{
          position: "relative",
          zIndex: 10,
          textAlign: "center",
          padding: "40px 24px",
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(30px)",
          transition: "all 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
        }}>
          <div style={{ fontSize: "11px", letterSpacing: "4px", color: "#B8845A", textTransform: "uppercase" as const, marginBottom: "16px" }}>
            Together With Their Families
          </div>
          <h1 style={{ fontSize: "clamp(40px, 10vw, 72px)", fontWeight: 300, lineHeight: 1.1, color: "#5C3D2E", margin: 0 }}>
            {groomName || "Groom"}
          </h1>
          <div style={{ fontSize: "20px", color: "#C9956B", margin: "8px 0", fontStyle: "italic" }}>&amp;</div>
          <h1 style={{ fontSize: "clamp(40px, 10vw, 72px)", fontWeight: 300, lineHeight: 1.1, color: "#5C3D2E", margin: 0 }}>
            {brideName || "Bride"}
          </h1>
          <div style={{ marginTop: "24px", fontSize: "13px", letterSpacing: "3px", color: "#B8845A", textTransform: "uppercase" as const }}>
            {dateFormatted}
          </div>
          <div style={{ marginTop: "4px", fontSize: "12px", color: "#C9956B" }}>
            {venue || "Wedding Venue"}{venueCity ? `, ${venueCity}` : ""}
          </div>

          {/* Scroll indicator */}
          <div className="blush-bounce" style={{ marginTop: "48px", opacity: 0.5 }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#B8845A" strokeWidth="1.5">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </div>
        </div>
      </section>

      {/* ═══ SCRATCH TO REVEAL DATE ═══ */}
      <section style={{ padding: "80px 24px", textAlign: "center", background: "linear-gradient(180deg, #FDF8F4, #FFF5EE)" }}>
        <div style={{ fontSize: "10px", letterSpacing: "4px", color: "#B8845A", textTransform: "uppercase" as const, marginBottom: "12px" }}>
          The Big Day
        </div>
        <h2 style={{ fontSize: "clamp(28px, 6vw, 40px)", fontWeight: 300, color: "#5C3D2E", margin: "0 0 32px 0" }}>
          Scratch to Reveal
        </h2>
        <ScratchToReveal dateText={`${dayNumber} ${monthName} ${yearStr}`} />
      </section>

      {/* ═══ COUNTDOWN ═══ */}
      <section style={{ padding: "80px 24px", textAlign: "center", background: "linear-gradient(180deg, #FFF5EE, #FDE8D8)" }}>
        <div style={{ fontSize: "10px", letterSpacing: "4px", color: "#B8845A", textTransform: "uppercase" as const, marginBottom: "12px" }}>
          Counting Every Moment
        </div>
        <h2 style={{ fontSize: "clamp(28px, 6vw, 40px)", fontWeight: 300, color: "#5C3D2E", margin: "0 0 40px 0" }}>
          Until We Say I Do
        </h2>
        <CountdownTimer targetDate={parsedDate} />
      </section>

      {/* ═══ EVENTS TIMELINE ═══ */}
      {events && events.length > 0 && (
        <section style={{ padding: "80px 24px", background: "#FDF8F4" }}>
          <div style={{ maxWidth: "600px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <div style={{ fontSize: "10px", letterSpacing: "4px", color: "#B8845A", textTransform: "uppercase" as const, marginBottom: "12px" }}>
                Celebrations
              </div>
              <h2 style={{ fontSize: "clamp(28px, 6vw, 40px)", fontWeight: 300, color: "#5C3D2E", margin: 0 }}>
                Wedding Events
              </h2>
            </div>

            {/* Timeline */}
            <div style={{ position: "relative" }}>
              {/* Vertical line */}
              <div style={{ position: "absolute", left: "20px", top: "8px", bottom: "8px", width: "2px", background: "linear-gradient(180deg, #D4A574, #E8C4A8)" }} />

              {events.map((event, i) => (
                <div key={i} style={{ position: "relative", paddingLeft: "56px", marginBottom: "40px" }}>
                  {/* Dot */}
                  <div style={{
                    position: "absolute",
                    left: "12px",
                    top: "8px",
                    width: "18px",
                    height: "18px",
                    borderRadius: "50%",
                    background: "#D4A574",
                    border: "3px solid #FDF8F4",
                    boxShadow: "0 0 0 2px #D4A574",
                  }} />

                  {/* Card */}
                  <div style={{
                    background: "rgba(255,255,255,0.8)",
                    backdropFilter: "blur(10px)",
                    borderRadius: "16px",
                    padding: "24px",
                    border: "1px solid rgba(200,160,120,0.15)",
                    boxShadow: "0 4px 20px rgba(180,130,100,0.08)",
                  }}>
                    <h3 style={{ fontSize: "20px", fontWeight: 600, color: "#5C3D2E", margin: "0 0 8px 0" }}>
                      {event.name}
                    </h3>
                    {event.date && (
                      <div style={{ fontSize: "13px", color: "#B8845A", marginBottom: "4px" }}>
                        📅 {new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                      </div>
                    )}
                    {event.time && (
                      <div style={{ fontSize: "13px", color: "#8B7355", marginBottom: "4px" }}>
                        🕐 {event.time}
                      </div>
                    )}
                    {event.venue && (
                      <div style={{ fontSize: "13px", color: "#8B7355", marginBottom: "8px" }}>
                        📍 {event.venue}
                      </div>
                    )}
                    {event.dresscode && (
                      <div style={{
                        display: "inline-block",
                        background: "linear-gradient(135deg, #F5E6D8, #EDDCC8)",
                        padding: "4px 12px",
                        borderRadius: "20px",
                        fontSize: "10px",
                        letterSpacing: "2px",
                        color: "#8B6914",
                        textTransform: "uppercase" as const,
                        fontWeight: 600,
                      }}>
                        👗 {event.dresscode}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══ DRESS CODE ═══ */}
      {events && events.some(e => e.dresscode) && (
        <section style={{ padding: "80px 24px", textAlign: "center", background: "linear-gradient(180deg, #FDF8F4, #FFF5EE)" }}>
          <div style={{ fontSize: "10px", letterSpacing: "4px", color: "#B8845A", textTransform: "uppercase" as const, marginBottom: "12px" }}>
            What To Wear
          </div>
          <h2 style={{ fontSize: "clamp(28px, 6vw, 40px)", fontWeight: 300, color: "#5C3D2E", margin: "0 0 40px 0" }}>
            Dress Code
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "16px", justifyContent: "center", maxWidth: "600px", margin: "0 auto" }}>
            {events.filter(e => e.dresscode).map((event, i) => (
              <div key={i} style={{
                background: "rgba(255,255,255,0.9)",
                borderRadius: "16px",
                padding: "24px",
                minWidth: "140px",
                flex: "1 1 140px",
                maxWidth: "200px",
                border: "1px solid rgba(200,160,120,0.15)",
                boxShadow: "0 4px 16px rgba(180,130,100,0.08)",
              }}>
                <div style={{ fontSize: "24px", marginBottom: "8px" }}>
                  {event.name.toLowerCase().includes("mehendi") ? "💚" :
                   event.name.toLowerCase().includes("sangeet") ? "💃" :
                   event.name.toLowerCase().includes("wedding") ? "💍" :
                   event.name.toLowerCase().includes("reception") ? "🥂" : "👗"}
                </div>
                <div style={{ fontSize: "14px", fontWeight: 600, color: "#5C3D2E", marginBottom: "4px" }}>
                  {event.name}
                </div>
                <div style={{ fontSize: "12px", color: "#B8845A", fontStyle: "italic" }}>
                  {event.dresscode}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ═══ VENUE ═══ */}
      <section style={{ padding: "80px 24px", textAlign: "center", background: "#FDF8F4" }}>
        <div style={{ maxWidth: "500px", margin: "0 auto" }}>
          <div style={{ fontSize: "10px", letterSpacing: "4px", color: "#B8845A", textTransform: "uppercase" as const, marginBottom: "12px" }}>
            The Venue
          </div>
          <h2 style={{ fontSize: "clamp(28px, 6vw, 40px)", fontWeight: 300, color: "#5C3D2E", margin: "0 0 12px 0" }}>
            {venue || "Wedding Venue"}
          </h2>
          {venueCity && (
            <div style={{ fontSize: "14px", color: "#8B7355", marginBottom: "32px" }}>
              {venueCity}
            </div>
          )}

          {/* Venue card */}
          <div style={{
            background: "rgba(255,255,255,0.9)",
            borderRadius: "20px",
            padding: "32px",
            border: "1px solid rgba(200,160,120,0.15)",
            boxShadow: "0 8px 32px rgba(180,130,100,0.1)",
          }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>📍</div>
            <div style={{ fontSize: "16px", fontWeight: 600, color: "#5C3D2E", marginBottom: "8px" }}>
              {venue || "Wedding Venue"}
            </div>
            {venueCity && <div style={{ fontSize: "13px", color: "#8B7355", marginBottom: "24px" }}>{venueCity}</div>}

            <a
              href={googleMapsLink || `https://maps.google.com/?q=${encodeURIComponent((venue || "") + " " + (venueCity || ""))}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "linear-gradient(135deg, #D4A574, #C9956B)",
                color: "white",
                padding: "12px 28px",
                borderRadius: "50px",
                fontSize: "12px",
                letterSpacing: "2px",
                textTransform: "uppercase" as const,
                textDecoration: "none",
                fontWeight: 600,
                boxShadow: "0 4px 16px rgba(200,150,100,0.3)",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              Open in Maps
            </a>
          </div>
        </div>
      </section>

      {/* ═══ THE COUPLE ═══ */}
      <section style={{ padding: "80px 24px", textAlign: "center", background: "linear-gradient(180deg, #FFF5EE, #FDE8D8)" }}>
        <div style={{ fontSize: "10px", letterSpacing: "4px", color: "#B8845A", textTransform: "uppercase" as const, marginBottom: "12px" }}>
          Together Forever
        </div>
        <h2 style={{ fontSize: "clamp(28px, 6vw, 40px)", fontWeight: 300, color: "#5C3D2E", margin: "0 0 40px 0" }}>
          The Happy Couple
        </h2>

        <div style={{ display: "flex", gap: "32px", justifyContent: "center", alignItems: "center", flexWrap: "wrap" as const }}>
          {/* Groom */}
          <div style={{ textAlign: "center" }}>
            <div style={{
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #E8D4C4, #D4B8A4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 12px",
              border: "3px solid rgba(200,160,120,0.3)",
              boxShadow: "0 4px 20px rgba(180,130,100,0.15)",
            }}>
              <span style={{ fontSize: "36px", color: "#8B7355", fontWeight: 300 }}>{(groomName || "G").charAt(0)}</span>
            </div>
            <div style={{ fontSize: "18px", fontWeight: 600, color: "#5C3D2E" }}>{groomName || "Groom"}</div>
            {groomParentsNames && <div style={{ fontSize: "12px", color: "#8B7355", marginTop: "4px" }}>Son of {groomParentsNames}</div>}
          </div>

          <div style={{ fontSize: "24px", color: "#D4A574" }}>❤️</div>

          {/* Bride */}
          <div style={{ textAlign: "center" }}>
            <div style={{
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #E8D4C4, #D4B8A4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 12px",
              border: "3px solid rgba(200,160,120,0.3)",
              boxShadow: "0 4px 20px rgba(180,130,100,0.15)",
            }}>
              <span style={{ fontSize: "36px", color: "#8B7355", fontWeight: 300 }}>{(brideName || "B").charAt(0)}</span>
            </div>
            <div style={{ fontSize: "18px", fontWeight: 600, color: "#5C3D2E" }}>{brideName || "Bride"}</div>
            {brideParentsNames && <div style={{ fontSize: "12px", color: "#8B7355", marginTop: "4px" }}>Daughter of {brideParentsNames}</div>}
          </div>
        </div>
      </section>

      {/* ═══ RSVP / FOOTER ═══ */}
      <section style={{ padding: "80px 24px", textAlign: "center", background: "#FDF8F4" }}>
        <div style={{ maxWidth: "400px", margin: "0 auto" }}>
          <div style={{ fontSize: "10px", letterSpacing: "4px", color: "#B8845A", textTransform: "uppercase" as const, marginBottom: "12px" }}>
            Be Our Guest
          </div>
          <h2 style={{ fontSize: "clamp(28px, 6vw, 40px)", fontWeight: 300, color: "#5C3D2E", margin: "0 0 16px 0" }}>
            We Can&apos;t Wait to<br />Celebrate With You
          </h2>
          <p style={{ fontSize: "14px", color: "#8B7355", lineHeight: 1.6, marginBottom: "32px" }}>
            Your presence would mean the world to us. We look forward to sharing this beautiful day with you.
          </p>

          <div style={{ fontSize: "13px", color: "#5C3D2E", marginTop: "32px", opacity: 0.4 }}>
            Made with 💕 by Wedora
          </div>
        </div>
      </section>

      {/* ═══ CSS Animations ═══ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&display=swap');

        @keyframes blush-petal-fall {
          0% { transform: translateY(-20px) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 0.6; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
        .blush-petal-fall { animation: blush-petal-fall linear infinite; }

        @keyframes blush-bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }
        .blush-bounce { animation: blush-bounce 2s infinite; }
      `}</style>
    </div>
  );
}
