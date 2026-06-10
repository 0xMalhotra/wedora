const fs = require('fs');
const path = require('path');

const templates = [
  {
    slug: 'golden-glamour',
    name: 'Golden Glamour',
    fontMain: "'Playfair Display', serif",
    fontSecondary: "'Outfit', sans-serif",
    bg: '#0A0A0A',
    text: '#F5DEB3',
    muted: '#D4AF37',
    subtle: '#333333',
    cssExtra: '.glitter { animation: shimmer 2s infinite; } @keyframes shimmer { 0% { opacity: 0.8; } 50% { opacity: 1; text-shadow: 0 0 10px #D4AF37; } 100% { opacity: 0.8; } }'
  },
  {
    slug: 'vintage-bloom',
    name: 'Vintage Bloom',
    fontMain: "'Cormorant Garamond', serif",
    fontSecondary: "'Cormorant Garamond', serif",
    bg: '#F4ECD8',
    text: '#4A3B32',
    muted: '#8C7A6B',
    subtle: '#D9C8B4',
    cssExtra: '.sepia-overlay { mix-blend-mode: multiply; opacity: 0.8; }'
  },
  {
    slug: 'neon-nights',
    name: 'Neon Nights',
    fontMain: "'Outfit', sans-serif",
    fontSecondary: "'Outfit', sans-serif",
    bg: '#050014',
    text: '#FFFFFF',
    muted: '#FF00FF',
    subtle: '#330033',
    cssExtra: '.neon-text { text-shadow: 0 0 10px #FF00FF, 0 0 20px #FF00FF; }'
  },
  {
    slug: 'lavender-haze',
    name: 'Lavender Haze',
    fontMain: "'Montserrat', sans-serif",
    fontSecondary: "'Outfit', sans-serif",
    bg: '#F5F3F9',
    text: '#4A3B52',
    muted: '#9B7EBD',
    subtle: '#D4CBE5',
    cssExtra: '.float { animation: floating 6s ease-in-out infinite; } @keyframes floating { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }'
  },
  {
    slug: 'rustic-charm',
    name: 'Rustic Charm',
    fontMain: "'Playfair Display', serif",
    fontSecondary: "'Outfit', sans-serif",
    bg: '#FAEDDF',
    text: '#5C4033',
    muted: '#C19A6B',
    subtle: '#E6D2B5',
    cssExtra: '.glow { box-shadow: 0 0 20px rgba(193,154,107,0.4); }'
  },
  {
    slug: 'crimson-silk',
    name: 'Crimson Silk',
    fontMain: "'Cinzel', serif",
    fontSecondary: "'Outfit', sans-serif",
    bg: '#4A0404',
    text: '#F5DEB3',
    muted: '#D4AF37',
    subtle: '#8B0000',
    cssExtra: '.mandala { animation: spin 20s linear infinite; } @keyframes spin { 100% { transform: rotate(360deg); } }'
  },
  {
    slug: 'winter-wonderland',
    name: 'Winter Wonderland',
    fontMain: "'Cormorant Garamond', serif",
    fontSecondary: "'Outfit', sans-serif",
    bg: '#F0F8FF',
    text: '#1E3A5F',
    muted: '#87CEEB',
    subtle: '#B0E0E6',
    cssExtra: '.snow { animation: fall 10s linear infinite; } @keyframes fall { 100% { transform: translateY(100vh); } }'
  },
  {
    slug: 'desert-terracotta',
    name: 'Desert Terracotta',
    fontMain: "'Playfair Display', serif",
    fontSecondary: "'Outfit', sans-serif",
    bg: '#FDFBF7',
    text: '#5C4033',
    muted: '#8B5A2B',
    subtle: '#F5F1E6',
    cssExtra: '@keyframes rotate-sunbeam { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } } .sunbeam { animation: rotate-sunbeam 60s linear infinite; }'
  },
  {
    slug: 'emerald-forest',
    name: 'Emerald Forest',
    fontMain: "'Cinzel', serif",
    fontSecondary: "'Outfit', sans-serif",
    bg: '#0B2B1B',
    text: '#F4F1EA',
    muted: '#D4AF37',
    subtle: '#15402A',
    cssExtra: '.firefly { position: absolute; width: 4px; height: 4px; background: #D4AF37; border-radius: 50%; box-shadow: 0 0 10px 2px rgba(212, 175, 55, 0.8); animation: float-firefly 5s ease-in-out infinite alternate; z-index: 1; } @keyframes float-firefly { 0% { transform: translate(0, 0) scale(1); opacity: 0.2; } 100% { transform: translate(20px, -30px) scale(1.5); opacity: 1; } }'
  },
  {
    slug: 'ocean-breeze',
    name: 'Ocean Breeze',
    fontMain: "'Montserrat', sans-serif",
    fontSecondary: "'Outfit', sans-serif",
    bg: '#F0F8FF',
    text: '#1E3A5F',
    muted: '#5B84B1',
    subtle: '#DDEBFA',
    cssExtra: '@keyframes float-wave { 0% { transform: translateY(0) scale(1); } 50% { transform: translateY(-10px) scale(1.02); } 100% { transform: translateY(0) scale(1); } } .wave-bg { animation: float-wave 10s ease-in-out infinite; }'
  }
];

const generateContent = (t) => `"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import type { TemplateProps } from "@/templates/types";

/* ─── Scratch-to-Reveal Component ─── */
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

    ctx.fillStyle = "${t.muted}";
    ctx.fillRect(0, 0, rect.width, rect.height);

    ctx.fillStyle = "${t.bg}";
    ctx.font = \`12px sans-serif\`;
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
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.fill();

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
    <div style={{ position: "relative", display: "inline-block", borderRadius: "16px", overflow: "hidden", border: \`1px solid \${"${t.muted}"}40\` }}>
      <div style={{ padding: "24px 48px", background: "${t.subtle}", textAlign: "center" }}>
        <span style={{ fontSize: "12px", letterSpacing: "3px", color: "${t.muted}", textTransform: "uppercase" }}>Save The Date</span>
        <div style={{ fontSize: "28px", fontWeight: 600, color: "${t.text}", marginTop: "8px" }}>{dateText}</div>
        {isRevealed && <div style={{ fontSize: "20px", marginTop: "4px" }}>🎉</div>}
      </div>
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", cursor: "grab", opacity: isRevealed ? 0 : 1, transition: "opacity 0.8s ease", touchAction: "none" }} onMouseDown={() => setIsScratching(true)} onMouseUp={() => setIsScratching(false)} onMouseLeave={() => setIsScratching(false)} onMouseMove={handleMove} onTouchStart={() => setIsScratching(true)} onTouchEnd={() => setIsScratching(false)} onTouchMove={handleMove} />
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
    <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
      {units.map((u) => (
        <div key={u.label} style={{ background: "${t.subtle}", borderRadius: "16px", padding: "20px 16px", minWidth: "72px", textAlign: "center", border: \`1px solid \${"${t.muted}"}40\` }}>
          <div style={{ fontSize: "32px", fontWeight: 700, color: "${t.text}", lineHeight: 1 }}>{u.value.toString().padStart(2, "0")}</div>
          <div style={{ fontSize: "9px", letterSpacing: "2px", color: "${t.muted}", textTransform: "uppercase", marginTop: "6px" }}>{u.label}</div>
        </div>
      ))}
    </div>
  );
}

export default function ${t.name.replace(/\s+/g, '')}Template({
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

  const text = "${t.text}";
  const muted = "${t.muted}";
  const subtle = "${t.subtle}";
  const bg = "${t.bg}";

  return (
    <div style={{ fontFamily: "${t.fontMain}", background: bg, color: text, minHeight: "100vh", overflowX: "hidden" }}>
      {/* HERO SECTION */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <div className="${t.slug === 'ocean-breeze' ? 'wave-bg' : ''}" style={{
          position: "absolute", inset: 0,
          backgroundImage: "url('/templates/${t.slug}/hero-bg.png')",
          backgroundSize: "cover", backgroundPosition: "center", opacity: 0.4, zIndex: 0
        }} />
        ${t.slug === 'desert-terracotta' ? '<div className="sunbeam" style={{ position: "absolute", top: "-20%", left: "-10%", width: "150%", height: "150%", background: "radial-gradient(circle, rgba(210,180,140,0.4) 0%, transparent 60%)", zIndex: 0 }} />' : ''}
        ${t.slug === 'emerald-forest' ? '{Array.from({ length: 20 }).map((_, i) => (<div key={i} className="firefly" style={{left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 5}s`, animationDuration: `${5 + Math.random() * 5}s`}} />))}' : ''}
        
        <div style={{
          position: "relative", zIndex: 10, textAlign: "center", padding: "40px 24px",
          opacity: mounted ? 1 : 0, transform: mounted ? "translateY(0)" : "translateY(20px)",
          transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1)",
          background: "${t.bg === '#0A0A0A' || t.bg === '#050014' || t.bg === '#4A0404' || t.bg === '#0B2B1B' ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.5)'}",
          backdropFilter: "blur(10px)", borderRadius: "20px"
        }}>
          <div style={{ fontSize: "12px", letterSpacing: "6px", color: muted, textTransform: "uppercase", marginBottom: "24px", fontFamily: "${t.fontSecondary}" }}>
            Celebrate With Us
          </div>

          <h1 className="${t.slug === 'neon-nights' ? 'neon-text' : t.slug === 'golden-glamour' ? 'glitter' : ''}" style={{ fontSize: "clamp(48px, 14vw, 96px)", fontWeight: 400, lineHeight: 1, color: text, margin: 0 }}>
            {brideName || "Bride"}
          </h1>
          <div style={{ fontSize: "20px", color: muted, margin: "16px 0", letterSpacing: "4px", fontStyle: "italic" }}>&amp;</div>
          <h1 className="${t.slug === 'neon-nights' ? 'neon-text' : t.slug === 'golden-glamour' ? 'glitter' : ''}" style={{ fontSize: "clamp(48px, 14vw, 96px)", fontWeight: 400, lineHeight: 1, color: text, margin: 0 }}>
            {groomName || "Groom"}
          </h1>

          <div style={{ width: "60px", height: "1px", background: muted, margin: "32px auto" }} />

          <div style={{ fontSize: "14px", letterSpacing: "4px", color: text, textTransform: "uppercase", fontFamily: "${t.fontSecondary}" }}>
            {dateFormatted}
          </div>
          <div style={{ marginTop: "8px", fontSize: "12px", color: muted, fontFamily: "${t.fontSecondary}" }}>
            {venue || "Wedding Venue"}{venueCity ? \` · \${venueCity}\` : ""}
          </div>
        </div>
      </section>

      {/* SCRATCH TO REVEAL DATE */}
      <section style={{ padding: "80px 24px", textAlign: "center" }}>
        <div style={{ fontSize: "10px", letterSpacing: "4px", color: muted, textTransform: "uppercase", marginBottom: "12px", fontFamily: "${t.fontSecondary}" }}>The Big Day</div>
        <h2 style={{ fontSize: "clamp(28px, 6vw, 40px)", fontWeight: 400, color: text, margin: "0 0 32px 0" }}>Scratch to Reveal</h2>
        <ScratchToReveal dateText={\`\${dayNumber} \${monthName} \${yearStr}\`} />
      </section>

      {/* COUNTDOWN */}
      <section style={{ padding: "80px 24px", textAlign: "center", background: subtle }}>
        <div style={{ fontSize: "10px", letterSpacing: "4px", color: muted, textTransform: "uppercase", marginBottom: "12px", fontFamily: "${t.fontSecondary}" }}>Counting Every Moment</div>
        <h2 style={{ fontSize: "clamp(28px, 6vw, 40px)", fontWeight: 400, color: text, margin: "0 0 40px 0" }}>Until We Say I Do</h2>
        <CountdownTimer targetDate={parsedDate} />
      </section>

      {/* EVENTS GRID */}
      {events && events.length > 0 && (
        <section style={{ padding: "100px 24px" }}>
          <div style={{ maxWidth: "700px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <div style={{ fontSize: "10px", letterSpacing: "5px", color: muted, textTransform: "uppercase", marginBottom: "12px", fontFamily: "${t.fontSecondary}" }}>Schedule</div>
              <h2 style={{ fontSize: "clamp(28px, 5vw, 36px)", fontWeight: 400, color: text, margin: 0 }}>Wedding Events</h2>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
              {events.map((event, i) => (
                <div key={i} style={{
                  background: subtle,
                  borderRadius: "12px",
                  padding: "28px",
                  border: \`1px solid \${muted}40\`,
                }}>
                  <h3 style={{ fontSize: "20px", fontWeight: 600, color: text, margin: "0 0 12px 0" }}>{event.name}</h3>
                  <div style={{ fontSize: "13px", color: text, lineHeight: 1.8, fontFamily: "${t.fontSecondary}" }}>
                    {event.date && <div>{new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</div>}
                    {event.time && <div>{event.time}</div>}
                    {event.venue && <div>{event.venue}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* DRESS CODE */}
      {events && events.some(e => e.dresscode) && (
        <section style={{ padding: "80px 24px", textAlign: "center", background: subtle }}>
          <div style={{ fontSize: "10px", letterSpacing: "4px", color: muted, textTransform: "uppercase", marginBottom: "12px", fontFamily: "${t.fontSecondary}" }}>What To Wear</div>
          <h2 style={{ fontSize: "clamp(28px, 6vw, 40px)", fontWeight: 400, color: text, margin: "0 0 40px 0" }}>Dress Code</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "center", maxWidth: "600px", margin: "0 auto" }}>
            {events.filter(e => e.dresscode).map((event, i) => (
              <div key={i} style={{ background: bg, borderRadius: "16px", padding: "24px", minWidth: "140px", flex: "1 1 140px", maxWidth: "200px", border: \`1px solid \${muted}40\` }}>
                <div style={{ fontSize: "14px", fontWeight: 600, color: text, marginBottom: "4px" }}>{event.name}</div>
                <div style={{ fontSize: "12px", color: muted, fontStyle: "italic", fontFamily: "${t.fontSecondary}" }}>{event.dresscode}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* VENUE / MAP */}
      <section style={{ padding: "80px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: "500px", margin: "0 auto" }}>
          <div style={{ fontSize: "10px", letterSpacing: "4px", color: muted, textTransform: "uppercase", marginBottom: "12px", fontFamily: "${t.fontSecondary}" }}>The Venue</div>
          <h2 style={{ fontSize: "clamp(28px, 6vw, 40px)", fontWeight: 400, color: text, margin: "0 0 12px 0" }}>{venue || "Wedding Venue"}</h2>
          {venueCity && <div style={{ fontSize: "14px", color: muted, marginBottom: "32px", fontFamily: "${t.fontSecondary}" }}>{venueCity}</div>}

          <div style={{ background: subtle, borderRadius: "20px", padding: "32px", border: \`1px solid \${muted}40\` }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>📍</div>
            <div style={{ fontSize: "16px", fontWeight: 600, color: text, marginBottom: "8px" }}>{venue || "Wedding Venue"}</div>
            {venueCity && <div style={{ fontSize: "13px", color: muted, marginBottom: "24px", fontFamily: "${t.fontSecondary}" }}>{venueCity}</div>}

            <a href={googleMapsLink || \`https://maps.google.com/?q=\${encodeURIComponent((venue || "") + " " + (venueCity || ""))}\`} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", background: muted, color: bg, padding: "12px 28px", borderRadius: "50px", fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", textDecoration: "none", fontWeight: 600, fontFamily: "${t.fontSecondary}" }}>
              Open in Maps
            </a>
          </div>
        </div>
      </section>

      {/* CSS */}
      <style>{\`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400&family=Montserrat:ital,wght@0,300;0,400;1,300&family=Outfit:wght@300;400;500&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap');
        ${t.cssExtra}
      \`}</style>
    </div>
  );
}`;

templates.forEach(t => {
  const dir = path.join(__dirname, '..', 'src', 'templates', t.slug);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(path.join(dir, 'index.tsx'), generateContent(t));
});
