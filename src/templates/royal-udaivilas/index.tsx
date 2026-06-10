"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import type { TemplateProps } from "@/templates/types";

// ═══════════════════════════════════════════════════════════
// Royal Udaivilas — React Template Component
// Ported from the original HTML/CSS/JS Udaivilas design
// Receives all data via props — no hardcoded content
// ═══════════════════════════════════════════════════════════

export default function RoyalUdaivilasTemplate({
  brideName,
  groomName,
  weddingDate,
  venue,
  venueCity,
  events,
  brideParentsNames,
  groomParentsNames,
  isPreview,
}: TemplateProps) {
  const [stars, setStars] = useState<{top: string, left: string, width: string, height: string, animationDelay: string, animationDuration: string}[]>([]);

  useEffect(() => {
    // Generate stars only on the client side to avoid hydration mismatch and purity errors
    const generatedStars = [...Array(100)].map(() => ({
      top: `${Math.random() * 60}%`,
      left: `${Math.random() * 100}%`,
      width: `${1 + Math.random() * 2}px`,
      height: `${1 + Math.random() * 2}px`,
      animationDelay: `${Math.random() * 4}s`,
      animationDuration: `${2 + Math.random() * 3}s`,
    }));
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStars(generatedStars);
  }, []);

  const parsedDate = weddingDate ? new Date(weddingDate) : new Date();
  const dateFormatted = parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const dayNumber = parsedDate.getDate().toString().padStart(2, "0");
  const monthName = parsedDate.toLocaleDateString("en-IN", { month: "long" }).toUpperCase();
  const yearWords = parsedDate.getFullYear().toString();
  const shortDate = `${dayNumber} · ${(parsedDate.getMonth() + 1).toString().padStart(2, "0")} · ${parsedDate.getFullYear()}`;

  return (
    <div className="royal-udaivilas" style={rootStyles}>
      {/* ─── Hero Section ─── */}
      <section style={heroStyles}>
        <div style={heroContentStyles}>
          {/* Decorative sky gradient */}
          <div style={skyGradientStyles} />

          {/* Stars (CSS-only version for React) */}
          <div style={starsContainerStyles}>
            {stars.map((star, i) => (
              <div
                key={i}
                className="absolute bg-white rounded-full animate-twinkle"
                style={{
                  ...starStyles,
                  ...star
                }}
              />
            ))}
          </div>

          {/* Names */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
            style={namesContainerStyles}
          >
            <span style={namesLabelStyles}>The Wedding of</span>
            <h1 style={nameStyles}>{groomName?.toUpperCase() || "GROOM"}</h1>
            <span style={ampersandStyles}>✦</span>
            <h1 style={nameStyles}>{brideName?.toUpperCase() || "BRIDE"}</h1>
            <span style={dateTagStyles}>{shortDate}</span>
          </motion.div>
        </div>
      </section>

      {/* ─── Invitation Section ─── */}
      <section style={invitationSectionStyles}>
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          style={sectionContentStyles}
        >
          <OrnamentDivider />
          <p style={hindiLabelStyles}>शुभ विवाह</p>
          <h2 style={invitationHeadingStyles}>
            WITH THE BLESSINGS<br />OF THE ALMIGHTY
          </h2>

          <div style={invitationBodyStyles}>
            <p style={bodyTextStyles}>{groomParentsNames || "The Family"}</p>
            <p style={bodyLightStyles}>cordially invite you to celebrate</p>
            <p style={bodyLightStyles}>the auspicious wedding of</p>
          </div>

          <div style={coupleNamesBlockStyles}>
            <span style={coupleHighlightStyles}>{groomName || "Groom"}</span>
            <span style={coupleWithStyles}>with</span>
            <span style={coupleHighlightStyles}>{brideName || "Bride"}</span>
          </div>

          <div style={dateBlockStyles}>
            <span style={dateMonthStyles}>{monthName}</span>
            <span style={dateDayStyles}>{dayNumber}</span>
            <span style={dateYearStyles}>{yearWords}</span>
          </div>

          <div style={venueBlockStyles}>
            <span style={venueLabelStyles}>AT</span>
            <span style={venueNameStyles}>{venue || "Wedding Venue"}</span>
            {venueCity && <span style={venueCityStyles}>{venueCity}</span>}
          </div>

          <OrnamentDivider />
        </motion.div>
      </section>

      {/* ─── Events Section ─── */}
      {events && events.length > 0 && (
        <section style={eventsSectionStyles}>
          <div style={sectionContentStyles}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", width: "100%" }}
            >
              <span style={sectionLabelStyles}>CELEBRATIONS</span>
              <h2 style={sectionTitleStyles}>Wedding Events</h2>
            </motion.div>

            <div style={eventsGridStyles}>
              {events.map((event, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                  style={eventCardStyles}
                >
                  <h3 style={eventNameStyles}>{event.name.toUpperCase()}</h3>
                  {event.date && <span style={eventDateStyles}>{new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }).toUpperCase()}</span>}
                  {event.time && <span style={eventTimeStyles}>{event.time}</span>}
                  {event.venue && <span style={eventVenueStyles}>{event.venue}</span>}
                  {event.dresscode && <span style={eventDresscodeStyles}>ATTIRE: {event.dresscode.toUpperCase()}</span>}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── Couple Section ─── */}
      <section style={coupleSectionStyles}>
        <div style={sectionContentStyles}>
          <motion.span 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            style={sectionLabelStyles}
          >TOGETHER FOREVER</motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={sectionTitleStyles}
          >The Couple</motion.h2>

          <div style={couplePortraitsStyles}>
            <motion.div 
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
              style={portraitBlockStyles}
            >
              <div style={portraitFrameStyles}>
                <div style={portraitPlaceholderStyles}>
                  <span style={portraitInitialStyles}>{(groomName || "G").charAt(0)}</span>
                </div>
              </div>
              <h3 style={portraitNameStyles}>{groomName || "Groom"}</h3>
              {groomParentsNames && <p style={portraitBioStyles}>Son of {groomParentsNames}</p>}
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
              style={coupleDividerStyles}
            >
              <span style={{ color: "#C9A84C", fontSize: "24px", opacity: 0.6 }}>&amp;</span>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
              style={portraitBlockStyles}
            >
              <div style={portraitFrameStyles}>
                <div style={portraitPlaceholderStyles}>
                  <span style={portraitInitialStyles}>{(brideName || "B").charAt(0)}</span>
                </div>
              </div>
              <h3 style={portraitNameStyles}>{brideName || "Bride"}</h3>
              {brideParentsNames && <p style={portraitBioStyles}>Daughter of {brideParentsNames}</p>}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── RSVP Section ─── */}
      <section style={rsvpSectionStyles}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          style={sectionContentStyles}
        >
          <OrnamentDivider />
          <h2 style={rsvpHeadingStyles}>
            We Would Be<br />Honoured By<br />Your Presence
          </h2>
          <p style={rsvpSubtextStyles}>Kindly confirm your gracious attendance</p>
        </motion.div>
      </section>

      {/* ─── Countdown Section ─── */}
      <CountdownSection weddingDate={parsedDate} venue={venue || "Wedding Venue"} venueCity={venueCity} dateFormatted={dateFormatted} brideName={brideName} groomName={groomName} />

      {/* ─── CSS Keyframes ─── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Unicase:wght@400;500;600;700&family=Cormorant:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,700&family=Cormorant+Upright:wght@300;400;500;600;700&family=Cormorant+Infant:wght@300;400;500;600;700&family=Aboreto&family=Gotu&display=swap');

        @keyframes twinkle {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.8; }
        }
      `}</style>
    </div>
  );
}

// ─── Countdown Sub-component ───
function CountdownSection({ weddingDate, venue, venueCity, dateFormatted, brideName, groomName }: {
  weddingDate: Date; venue: string; venueCity?: string; dateFormatted: string; brideName: string; groomName: string;
}) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const update = () => {
      const diff = weddingDate.getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, mins: 0, secs: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        mins: Math.floor((diff / (1000 * 60)) % 60),
        secs: Math.floor((diff / 1000) % 60),
      });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [weddingDate]);

  const pad = (n: number) => n.toString().padStart(2, "0");

  return (
    <section style={countdownSectionStyles}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
        style={sectionContentStyles}
      >
        <span style={{ ...sectionLabelStyles, color: "#E8D48B" }}>THE CELEBRATION BEGINS IN</span>

        <div style={timerContainerStyles}>
          {[
            { value: timeLeft.days, label: "DAYS" },
            { value: timeLeft.hours, label: "HOURS" },
            { value: timeLeft.mins, label: "MINUTES" },
            { value: timeLeft.secs, label: "SECONDS" },
          ].map((unit, i) => (
            <div key={unit.label} style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
              {i > 0 && <span style={timerSeparatorStyles}>:</span>}
              <div style={timerUnitStyles}>
                <span style={timerNumberStyles}>{pad(unit.value)}</span>
                <span style={timerLabelStyles}>{unit.label}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={countdownDateStyles}>
          <span>{dateFormatted}</span>
          <span style={countdownVenueStyles}>{venue}{venueCity ? `, ${venueCity}` : ""}</span>
        </div>

        <div style={footerStyles}>
          <p style={footerTextStyles}>Made with love</p>
          <p style={footerMonogramStyles}>{(groomName || "G").charAt(0)} ♥ {(brideName || "B").charAt(0)}</p>
        </div>
      </motion.div>
    </section>
  );
}

// ─── Ornament Divider ───
function OrnamentDivider() {
  return (
    <div style={{ width: "260px", maxWidth: "100%", margin: "0 auto" }}>
      <svg viewBox="0 0 300 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(150, 20)">
          <ellipse cx="0" cy="-3" rx="5" ry="10" fill="#C9A84C" opacity="0.8" />
          <ellipse cx="0" cy="-3" rx="5" ry="10" fill="#C9A84C" opacity="0.5" transform="rotate(30)" />
          <ellipse cx="0" cy="-3" rx="5" ry="10" fill="#C9A84C" opacity="0.5" transform="rotate(-30)" />
          <circle cx="0" cy="0" r="2" fill="#E8D48B" />
        </g>
        <g stroke="#C9A84C" strokeWidth="0.8" fill="none" transform="translate(150,20)">
          <path d="M -14,0 C -30,-6 -50,-4 -70,0" opacity="0.7" />
          <path d="M -70,0 C -85,4 -95,3 -110,0" opacity="0.4" />
          <path d="M -110,0 L -140,0" opacity="0.2" />
          <path d="M 14,0 C 30,-6 50,-4 70,0" opacity="0.7" />
          <path d="M 70,0 C 85,4 95,3 110,0" opacity="0.4" />
          <path d="M 110,0 L 140,0" opacity="0.2" />
        </g>
      </svg>
    </div>
  );
}

// ═══════════════════════════════════════════
// INLINE STYLES (scoped, no CSS leaking)
// ═══════════════════════════════════════════

const rootStyles: React.CSSProperties = {
  fontFamily: "'Cormorant Upright', 'Cormorant', serif",
  color: "#FFF8E7",
  lineHeight: 1.6,
  overflowX: "hidden",
};

const heroStyles: React.CSSProperties = {
  position: "relative",
  width: "100%",
  minHeight: "100vh",
  overflow: "hidden",
};

const heroContentStyles: React.CSSProperties = {
  position: "relative",
  width: "100%",
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
};

const skyGradientStyles: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  background: "linear-gradient(to bottom, #0A0E1A 0%, #1B2847 40%, #0A0E1A 100%)",
};

const starsContainerStyles: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  pointerEvents: "none",
};



const starStyles: React.CSSProperties = {
  position: "absolute",
  borderRadius: "50%",
  backgroundColor: "rgba(245, 230, 184, 0.6)",
  animation: "twinkle 3s ease-in-out infinite",
};

const namesContainerStyles: React.CSSProperties = {
  position: "relative",
  zIndex: 5,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "8px",
  paddingTop: "10vh",
};

const namesLabelStyles: React.CSSProperties = {
  fontFamily: "'Aboreto', sans-serif",
  fontSize: "10px",
  letterSpacing: "6px",
  color: "#E8D48B",
  textTransform: "uppercase",
};

const nameStyles: React.CSSProperties = {
  fontFamily: "'Cormorant Unicase', serif",
  fontWeight: 400,
  fontSize: "clamp(36px, 10vw, 56px)",
  letterSpacing: "8px",
  color: "#FFF8E7",
  textShadow: "0 2px 30px rgba(201, 168, 76, 0.3)",
  lineHeight: 1.1,
  margin: 0,
};

const ampersandStyles: React.CSSProperties = {
  fontSize: "16px",
  color: "#C9A84C",
  margin: "4px 0",
};

const dateTagStyles: React.CSSProperties = {
  fontFamily: "'Aboreto', sans-serif",
  fontSize: "11px",
  letterSpacing: "6px",
  color: "#E8D48B",
  marginTop: "12px",
};

const invitationSectionStyles: React.CSSProperties = {
  background: "linear-gradient(to bottom, #1a3d5c 0%, #1B2847 50%, #0A0E1A 100%)",
  minHeight: "100vh",
  position: "relative",
};

const sectionContentStyles: React.CSSProperties = {
  position: "relative",
  zIndex: 2,
  maxWidth: "480px",
  margin: "0 auto",
  padding: "80px 28px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "28px",
};

const hindiLabelStyles: React.CSSProperties = {
  fontFamily: "'Gotu', sans-serif",
  fontSize: "18px",
  color: "#E8D48B",
  letterSpacing: "2px",
};

const invitationHeadingStyles: React.CSSProperties = {
  fontFamily: "'Cormorant Unicase', serif",
  fontWeight: 400,
  fontSize: "clamp(20px, 6vw, 28px)",
  letterSpacing: "4px",
  color: "#C9A84C",
  textAlign: "center",
  lineHeight: 1.6,
};

const invitationBodyStyles: React.CSSProperties = {
  textAlign: "center",
  display: "flex",
  flexDirection: "column",
  gap: "4px",
  fontSize: "17px",
  lineHeight: 1.8,
};

const bodyTextStyles: React.CSSProperties = { color: "#FFF8E7" };
const bodyLightStyles: React.CSSProperties = { color: "#C8BFA0", fontSize: "16px" };

const coupleNamesBlockStyles: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "6px",
};

const coupleHighlightStyles: React.CSSProperties = {
  fontFamily: "'Cormorant Unicase', serif",
  fontSize: "clamp(28px, 8vw, 40px)",
  letterSpacing: "6px",
  color: "#FFF8E7",
  textShadow: "0 0 40px rgba(201, 168, 76, 0.25)",
};

const coupleWithStyles: React.CSSProperties = {
  fontFamily: "'Cormorant', serif",
  fontStyle: "italic",
  fontSize: "18px",
  color: "#C9A84C",
  letterSpacing: "3px",
};

const dateBlockStyles: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "6px",
  margin: "12px 0",
};

const dateMonthStyles: React.CSSProperties = {
  fontFamily: "'Aboreto', sans-serif",
  fontSize: "10px",
  letterSpacing: "6px",
  color: "#E8D48B",
};

const dateDayStyles: React.CSSProperties = {
  fontFamily: "'Cormorant Unicase', serif",
  fontSize: "clamp(60px, 18vw, 80px)",
  color: "#FFF8E7",
  lineHeight: 1,
  letterSpacing: "4px",
  textShadow: "0 0 60px rgba(201, 168, 76, 0.2)",
};

const dateYearStyles: React.CSSProperties = {
  fontFamily: "'Aboreto', sans-serif",
  fontSize: "10px",
  letterSpacing: "6px",
  color: "#E8D48B",
};

const venueBlockStyles: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "6px",
  textAlign: "center",
};

const venueLabelStyles: React.CSSProperties = {
  fontFamily: "'Aboreto', sans-serif",
  fontSize: "9px",
  letterSpacing: "6px",
  color: "#C8BFA0",
};

const venueNameStyles: React.CSSProperties = {
  fontFamily: "'Cormorant', serif",
  fontSize: "22px",
  fontWeight: 600,
  color: "#C9A84C",
  letterSpacing: "2px",
};

const venueCityStyles: React.CSSProperties = {
  fontFamily: "'Cormorant Infant', serif",
  fontSize: "14px",
  color: "#C8BFA0",
  letterSpacing: "2px",
};

const eventsSectionStyles: React.CSSProperties = {
  background: "linear-gradient(to bottom, #0A0E1A 0%, #0f1628 30%, #0f1628 70%, #0A0E1A 100%)",
};

const sectionLabelStyles: React.CSSProperties = {
  fontFamily: "'Aboreto', sans-serif",
  fontSize: "10px",
  letterSpacing: "6px",
  color: "#E8D48B",
  textTransform: "uppercase",
};

const sectionTitleStyles: React.CSSProperties = {
  fontFamily: "'Cormorant Unicase', serif",
  fontWeight: 400,
  fontSize: "clamp(24px, 7vw, 34px)",
  letterSpacing: "5px",
  color: "#C9A84C",
  textAlign: "center",
};

const eventsGridStyles: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr",
  gap: "20px",
  width: "100%",
};

const eventCardStyles: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "10px",
  padding: "28px 20px",
  background: "rgba(212, 197, 160, 0.06)",
  border: "1px solid rgba(201, 168, 76, 0.18)",
  textAlign: "center",
};

const eventNameStyles: React.CSSProperties = {
  fontFamily: "'Cormorant Unicase', serif",
  fontWeight: 400,
  fontSize: "20px",
  letterSpacing: "5px",
  color: "#C9A84C",
};

const eventDateStyles: React.CSSProperties = {
  fontFamily: "'Aboreto', sans-serif",
  fontSize: "10px",
  letterSpacing: "4px",
  color: "#E8D48B",
};

const eventTimeStyles: React.CSSProperties = {
  fontFamily: "'Cormorant Infant', serif",
  fontSize: "15px",
  color: "#FFF8E7",
};

const eventVenueStyles: React.CSSProperties = {
  fontFamily: "'Cormorant Infant', serif",
  fontSize: "14px",
  color: "#C8BFA0",
};

const eventDresscodeStyles: React.CSSProperties = {
  fontFamily: "'Aboreto', sans-serif",
  fontSize: "8px",
  letterSpacing: "4px",
  color: "#C8BFA0",
  marginTop: "4px",
  paddingTop: "12px",
  borderTop: "1px solid rgba(201, 168, 76, 0.1)",
  width: "100%",
};

const coupleSectionStyles: React.CSSProperties = {
  background: "#0A0E1A",
};

const couplePortraitsStyles: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "16px",
  width: "100%",
};

const portraitBlockStyles: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "16px",
};

const portraitFrameStyles: React.CSSProperties = {
  width: "200px",
  height: "260px",
  border: "2px solid #C9A84C",
  padding: "8px",
  position: "relative",
  overflow: "hidden",
};

const portraitPlaceholderStyles: React.CSSProperties = {
  width: "100%",
  height: "100%",
  background: "linear-gradient(135deg, rgba(201,168,76,0.08), rgba(27,40,71,0.5), rgba(201,168,76,0.05))",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const portraitInitialStyles: React.CSSProperties = {
  fontFamily: "'Cormorant Unicase', serif",
  fontSize: "64px",
  color: "rgba(201, 168, 76, 0.2)",
  letterSpacing: "4px",
};

const portraitNameStyles: React.CSSProperties = {
  fontFamily: "'Cormorant Unicase', serif",
  fontWeight: 400,
  fontSize: "20px",
  letterSpacing: "3px",
  color: "#FFF8E7",
};

const portraitBioStyles: React.CSSProperties = {
  fontFamily: "'Cormorant Infant', serif",
  fontSize: "13px",
  color: "#C8BFA0",
  textAlign: "center",
};

const coupleDividerStyles: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  height: "60px",
};

const rsvpSectionStyles: React.CSSProperties = {
  background: "linear-gradient(to bottom, #0A0E1A 0%, #1B2847 50%, #0A0E1A 100%)",
  minHeight: "60vh",
  display: "flex",
  alignItems: "center",
};

const rsvpHeadingStyles: React.CSSProperties = {
  fontFamily: "'Cormorant Unicase', serif",
  fontWeight: 400,
  fontSize: "clamp(22px, 6.5vw, 32px)",
  letterSpacing: "4px",
  color: "#C9A84C",
  textAlign: "center",
  lineHeight: 1.5,
};

const rsvpSubtextStyles: React.CSSProperties = {
  fontFamily: "'Cormorant Upright', serif",
  fontSize: "17px",
  color: "#C8BFA0",
  textAlign: "center",
};

const countdownSectionStyles: React.CSSProperties = {
  minHeight: "80vh",
  display: "flex",
  alignItems: "center",
  background: "linear-gradient(to bottom, #0A0E1A 0%, #1B2847 50%, #0A0E1A 100%)",
  position: "relative",
};

const timerContainerStyles: React.CSSProperties = {
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "center",
  gap: "4px",
  flexWrap: "wrap",
};

const timerUnitStyles: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "8px",
  minWidth: "54px",
};

const timerNumberStyles: React.CSSProperties = {
  fontFamily: "'Cormorant Unicase', serif",
  fontSize: "clamp(36px, 10vw, 52px)",
  color: "#F5E6B8",
  lineHeight: 1,
  letterSpacing: "2px",
};

const timerLabelStyles: React.CSSProperties = {
  fontFamily: "'Aboreto', sans-serif",
  fontSize: "8px",
  letterSpacing: "3px",
  color: "#C8BFA0",
};

const timerSeparatorStyles: React.CSSProperties = {
  fontFamily: "'Cormorant Unicase', serif",
  fontSize: "clamp(28px, 8vw, 36px)",
  color: "#C9A84C",
  opacity: 0.4,
  lineHeight: 1,
  marginTop: "2px",
};

const countdownDateStyles: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "6px",
  textAlign: "center",
  fontFamily: "'Cormorant Upright', serif",
  fontSize: "17px",
  color: "#E8D48B",
};

const countdownVenueStyles: React.CSSProperties = {
  fontFamily: "'Cormorant Infant', serif",
  fontSize: "14px",
  color: "#C8BFA0",
};

const footerStyles: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "12px",
  marginTop: "40px",
  paddingTop: "40px",
  borderTop: "1px solid rgba(201, 168, 76, 0.1)",
  width: "100%",
};

const footerTextStyles: React.CSSProperties = {
  fontFamily: "'Cormorant Infant', serif",
  fontSize: "12px",
  color: "#C8BFA0",
  letterSpacing: "2px",
};

const footerMonogramStyles: React.CSSProperties = {
  fontFamily: "'Cormorant Unicase', serif",
  fontSize: "18px",
  color: "#C9A84C",
  letterSpacing: "6px",
  opacity: 0.7,
};
