import type { Metadata } from "next";
import { forCard } from "@/components/store/DesignCard";
import Shop from "@/components/store/Shop";
import { PLAYABLE } from "@/lib/playable";
import { getActiveTemplates } from "@/templates/registry";

export const metadata: Metadata = { title: "All designs", description: "Every Wedora wedding invitation design with its price. See any of them with your own names before you pay." };

// Shown first and last in the shop. Everything else keeps its usual order.
const FIRST = [...PLAYABLE.map((p) => p.slug), "midnight-palace", "crimson-silk", "blush-garden", "golden-glamour", "ocean-breeze"];
const LAST = ["modern-minimal", "punya-framer", "framer-premium"];
const place = (slug: string) => (FIRST.includes(slug) ? FIRST.indexOf(slug) : LAST.includes(slug) ? 200 + LAST.indexOf(slug) : 100);

export default function DesignsPage() {
  const designs = getActiveTemplates().sort((a, b) => place(a.slug) - place(b.slug));
  return <Shop designs={designs.map(forCard)} />;
}
