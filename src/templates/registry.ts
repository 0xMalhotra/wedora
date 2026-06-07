// ═══════════════════════════════════════════════════════════
// Template Registry — Central registration of all templates
// Adding a new template = adding one entry here + the component
// ═══════════════════════════════════════════════════════════

import type { TemplateRegistryEntry } from "./types";

export const templateRegistry: TemplateRegistryEntry[] = [
  {
    id: "royal-udaivilas",
    name: "Royal Udaivilas",
    slug: "royal-udaivilas",
    price: 2999,
    thumbnail: "/templates/royal-udaivilas/thumbnail.png",
    description:
      "A grand royal wedding invitation inspired by the palatial elegance of Udaipur. Features a cinematic night-sky hero with twinkling stars, parallax palace imagery, floating gold particles, and a full-screen countdown timer. Perfect for couples dreaming of a regal celebration.",
    shortDescription: "Royal palace-inspired cinematic invitation",
    features: [
      "Cinematic parallax hero",
      "Twinkling star canvas",
      "Floating gold particles",
      "Scroll-reveal animations",
      "Countdown timer",
      "RSVP via WhatsApp",
      "Journey to venue section",
      "Couple portraits",
    ],
    supportedEvents: ["Mehendi", "Sangeet", "Wedding", "Reception", "Haldi", "Engagement"],
    hasMusic: true,
    hasGallery: true,
    hasRSVP: true,
    hasCountdown: true,
    deliveryDays: 3,
    isActive: true,
    component: () => import("./royal-udaivilas"),
  },
  {
    id: "floral-luxury",
    name: "Floral Elegance",
    slug: "floral-luxury",
    price: 1999,
    thumbnail: "/templates/floral-luxury/thumbnail.png",
    description:
      "A soft, romantic wedding invitation adorned with watercolor floral motifs in blush pink and sage green. Features delicate botanical frames, flowing script typography, and gentle fade-in animations. Ideal for couples who love garden-inspired elegance.",
    shortDescription: "Romantic watercolor floral design",
    features: [
      "Watercolor floral borders",
      "Botanical ornaments",
      "Elegant script typography",
      "Fade-in animations",
      "Countdown timer",
      "RSVP section",
      "Event cards",
      "Couple section",
    ],
    supportedEvents: ["Engagement", "Haldi", "Mehendi", "Sangeet", "Wedding", "Reception"],
    hasMusic: true,
    hasGallery: true,
    hasRSVP: true,
    hasCountdown: true,
    deliveryDays: 2,
    isActive: true,
    component: () => import("./floral-luxury"),
  },
  {
    id: "modern-minimal",
    name: "Modern Minimal",
    slug: "modern-minimal",
    price: 1499,
    thumbnail: "/templates/modern-minimal/thumbnail.png",
    description:
      "A clean, contemporary wedding invitation with bold typography, geometric accents, and a sophisticated black-and-gold palette. Features smooth transitions, grid-based layouts, and a modern aesthetic that feels both timeless and fresh.",
    shortDescription: "Clean contemporary design with bold typography",
    features: [
      "Bold modern typography",
      "Geometric accents",
      "Smooth transitions",
      "Grid layout",
      "Countdown timer",
      "RSVP section",
      "Event timeline",
      "Minimalist couple section",
    ],
    supportedEvents: ["Engagement", "Haldi", "Mehendi", "Sangeet", "Wedding", "Reception"],
    hasMusic: false,
    hasGallery: true,
    hasRSVP: true,
    hasCountdown: true,
    deliveryDays: 2,
    isActive: true,
    component: () => import("./modern-minimal"),
  },
  {
    id: "royal-mandala",
    name: "Royal Mandala",
    slug: "royal-mandala",
    price: 3499,
    thumbnail: "/templates/royal-mandala/thumbnail.jpg",
    description: "A rich, vibrant, and incredibly detailed wedding invitation inspired by traditional Indian royal architecture and mandalas. Features complex glassmorphism, floating petals, and an ambient background.",
    shortDescription: "Traditional Indian royal architecture and mandalas",
    features: [
      "Cinematic Backgrounds",
      "Floating Petals & Diya Glows",
      "Interactive Navigation Dock",
      "Royal Mughal Arch Details",
      "Glassmorphism Cards",
      "Custom Countdowns",
    ],
    supportedEvents: ["Engagement", "Haldi", "Mehendi", "Sangeet", "Wedding", "Reception"],
    hasMusic: true,
    hasGallery: true,
    hasRSVP: true,
    hasCountdown: true,
    deliveryDays: 4,
    isActive: true,
    component: () => import("./royal-mandala"),
  },
  {
    id: "framer-premium",
    name: "Heritage Elegance",
    slug: "framer-premium",
    price: 4999,
    thumbnail: "/templates/framer-premium/thumbnail.png",
    description: "Our most premium, bespoke design crafted for royal weddings. Features breathtaking typography, custom narrations, and unparalleled elegance.",
    shortDescription: "Bespoke premium design with elegant typography",
    features: [
      "Bespoke Premium Design",
      "Elegant Typography",
      "Cinematic Transitions",
      "Custom Narrations",
      "Interactive Maps",
    ],
    supportedEvents: ["Engagement", "Haldi", "Mehendi", "Sangeet", "Wedding", "Reception"],
    hasMusic: true,
    hasGallery: false,
    hasRSVP: false,
    hasCountdown: false,
    deliveryDays: 5,
    isActive: true,
    component: () => import("./framer-premium"),
  },
];

// ─── Helper Functions ───

export function getTemplateBySlug(slug: string): TemplateRegistryEntry | undefined {
  return templateRegistry.find((t) => t.slug === slug && t.isActive);
}

export function getActiveTemplates(): TemplateRegistryEntry[] {
  return templateRegistry.filter((t) => t.isActive);
}

export function getAllTemplateSlugs(): string[] {
  return templateRegistry.filter((t) => t.isActive).map((t) => t.slug);
}
