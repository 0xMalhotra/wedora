import type { Metadata } from "next";
import { forCard } from "@/components/store/DesignCard";
import Shop from "@/components/store/Shop";
import { place } from "@/lib/playable";
import { getActiveTemplates } from "@/templates/registry";

export const metadata: Metadata = { title: "All designs", description: "Every Wedora wedding invitation design with its price. See any of them with your own names before you pay." };

export default function DesignsPage() {
  return <Shop designs={getActiveTemplates().sort((a, b) => place(a.slug) - place(b.slug)).map(forCard)} />;
}
