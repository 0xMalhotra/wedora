"use client";

import type { TemplateProps } from "../types";
import { isAtelier } from "../atelier/themes";
import { Gallery, MusicButton, RsvpButton } from "./Interactive";
import { rsvpLink } from "./helpers";

// These designs place the RSVP inside their own layout.
const HAS_OWN_RSVP = new Set(["punya-framer", "framer-premium", "royal-udaivilas", "royal-mandala", "shaadi-highway", "saat-phere", "radha-krishna"]);

// [background, text, accent] taken from each design.
const COLOURS: Record<string, [string, string, string]> = {
  "floral-luxury": ["#FEFBF7", "#4A3F35", "#A8626C"],
  "modern-minimal": ["#FFFFFF", "#111111", "#8A6D1F"],
  "punya-framer": ["#06101F", "#F1DFA6", "#F1DFA6"],
  "framer-premium": ["#F6E6C4", "#8F1F1B", "#8F1F1B"],
  "royal-udaivilas": ["#0A0E1A", "#FFF8E7", "#C9A84C"],
  "royal-mandala": ["#361C24", "#F5DEB3", "#D4AF37"],
};

/** RSVP and music for every design, so what the shop lists as included really is. */
export default function InviteExtras({ slug, invite }: { slug: string; invite: TemplateProps }) {
  const showRsvp = !HAS_OWN_RSVP.has(slug) && !isAtelier(slug) && (invite.isPreview || rsvpLink(invite));
  const [bg, text, accent] = COLOURS[slug] ?? ["#FFFFFF", "#222222", "#8A6D1F"];
  return (
    <>
      {!isAtelier(slug) && !["shaadi-highway", "saat-phere", "radha-krishna"].includes(slug) && (
        <Gallery
          invite={invite}
          title="Our moments"
          className="inv-moments"
          style={{ background: bg, color: text, padding: "72px 20px", position: "relative", fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(28px, 8vw, 40px)", lineHeight: 1.2, textAlign: "center" }}
        />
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
