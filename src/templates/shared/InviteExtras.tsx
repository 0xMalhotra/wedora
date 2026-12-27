"use client";

import type { TemplateProps } from "../types";
import { MusicButton, RsvpButton } from "./Interactive";
import { rsvpLink } from "./helpers";

// These designs place the RSVP inside their own layout.
const HAS_OWN_RSVP = new Set(["punya-framer", "framer-premium", "royal-udaivilas", "royal-mandala"]);

// [background, text, accent] taken from each design.
const COLOURS: Record<string, [string, string, string]> = {
  "blush-garden": ["#FFF5F5", "#5B3A3A", "#B5646E"],
  "crimson-silk": ["#4A0404", "#F5DEB3", "#D4AF37"],
  "desert-terracotta": ["#FDFBF7", "#5C4033", "#B06B49"],
  "emerald-forest": ["#0B2B1B", "#F4F1EA", "#D4AF37"],
  "ethereal-ivory": ["#FAFAF7", "#2C2C2C", "#7C6C5C"],
  "floral-luxury": ["#FDF6F5", "#5B4A4A", "#A8626C"],
  "golden-glamour": ["#0A0A0A", "#F5DEB3", "#D4AF37"],
  "lavender-haze": ["#1A1025", "#F5F3F9", "#C084FC"],
  "midnight-palace": ["#0B0820", "#F5E6B8", "#D4AF37"],
  "modern-minimal": ["#FFFFFF", "#111111", "#8A6D1F"],
  "neon-nights": ["#050014", "#FFFFFF", "#E879F9"],
  "ocean-breeze": ["#0F172A", "#F0F8FF", "#38BDF8"],
  "rustic-charm": ["#FAEDDF", "#5C4033", "#8C6C4B"],
  "vintage-bloom": ["#FAF5ED", "#4A3B32", "#8A705B"],
  "winter-wonderland": ["#0B1726", "#F0F8FF", "#7DD3FC"],
  "punya-framer": ["#06101F", "#F1DFA6", "#F1DFA6"],
  "framer-premium": ["#F6E6C4", "#8F1F1B", "#8F1F1B"],
  "royal-udaivilas": ["#0A0E1A", "#FFF8E7", "#C9A84C"],
  "royal-mandala": ["#361C24", "#F5DEB3", "#D4AF37"],
};

/** RSVP and music for every design, so what the shop lists as included really is. */
export default function InviteExtras({ slug, invite }: { slug: string; invite: TemplateProps }) {
  const showRsvp = !HAS_OWN_RSVP.has(slug) && (invite.isPreview || rsvpLink(invite));
  const [bg, text, accent] = COLOURS[slug] ?? ["#FFFFFF", "#222222", "#8A6D1F"];
  return (
    <>
      {invite.photos?.length > 0 && (
        <section style={{ background: bg, color: text, padding: "72px 20px", position: "relative" }}>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(28px, 8vw, 40px)", lineHeight: 1.2, textAlign: "center", marginBottom: 28 }}>
            Our moments
          </div>
          <div style={{ maxWidth: 720, margin: "0 auto", columns: invite.photos.length === 1 ? 1 : 2, columnGap: 10 }}>
            {invite.photos.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt={`${invite.brideName} and ${invite.groomName}, photo ${i + 1}`} loading="lazy" style={{ width: "100%", display: "block", marginBottom: 10, breakInside: "avoid" }} />
            ))}
          </div>
        </section>
      )}
      {showRsvp && (
        <section style={{ background: bg, color: text, padding: "72px 24px 96px", textAlign: "center", position: "relative" }}>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(28px, 8vw, 40px)", lineHeight: 1.2 }}>
            Will you join us?
          </div>
          <div style={{ margin: "12px 0 28px", fontSize: 15, opacity: 0.8 }}>Kindly let the family know</div>
          <RsvpButton
            invite={invite}
            style={{ display: "inline-block", padding: "14px 30px", border: `1px solid ${accent}`, color: text, fontSize: 14, letterSpacing: 1, borderRadius: 999 }}
          />
        </section>
      )}
      {slug !== "royal-mandala" && <MusicButton src={invite.music} />}
    </>
  );
}
