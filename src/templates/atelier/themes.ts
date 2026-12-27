import type { Look } from "@/components/shared/animations/DynamicParticles";

/** Everything that makes one design different from another. */
export interface AtelierTheme {
  slug: string;
  art: {
    /** Width of the square artwork, in percent of the invitation's width */
    size: number;
    /** How far the artwork is shifted left, same unit */
    left: number;
    /** The blank panel painted into the artwork, as fractions of it */
    panel: { x: number; y: number; w: number; h: number };
    /** Two strips of the artwork reused lower down: the middle of each, as a fraction */
    bands: [number, number?];
    /** Covers the middle of an artwork that has no blank panel */
    seal?: boolean;
    /** Moves the artwork down, to leave sky above it for the names */
    drop?: number;
  };
  colors: { /** Surrounds the artwork on tall screens */ edge: string; page: string; alt: string; ink: string; soft: string; accent: string; panelInk: string; panelSoft: string; button: string; buttonInk: string };
  fonts: { url: string; display: string; body: string; names?: string };
  names: { max: number; glyph: number };
  opening: string;
  invitation: string;
  closing: string;
  events: "arch" | "leaf" | "ticket" | "royal" | "deco" | "ledger" | "cloud" | "neon" | "postcard" | "frost" | "petal" | "jharokha" | "linen";
  particles: Look;
}

const g = (families: string) => `https://fonts.googleapis.com/css2?${families}&family=Tiro+Devanagari+Hindi&display=swap`;

export const atelierThemes = {
  "desert-terracotta": {
    slug: "desert-terracotta",
    art: { size: 150, left: 25, panel: { x: 0.315, y: 0.37, w: 0.37, h: 0.4 }, bands: [0.84, 0.13] },
    colors: { edge: "#EFE8DD", page: "#FBF3E9", alt: "#F3DFCD", ink: "#53301F", soft: "#7A523D", accent: "#A34E2A", panelInk: "#6B3219", panelSoft: "#7E4A31", button: "#A34E2A", buttonInk: "#FFF7EE" },
    fonts: { url: g("family=Italiana&family=Jost:ital,wght@0,400;0,500;1,400"), display: "'Italiana'", body: "'Jost'" },
    names: { max: 12, glyph: 0.52 },
    opening: "The wedding of",
    invitation: "With warm hearts, we invite you to celebrate our wedding",
    closing: "Your presence will complete our day",
    events: "arch",
    particles: "dust",
  },
  "emerald-forest": {
    slug: "emerald-forest",
    art: { size: 158, left: 28.5, panel: { x: 0.355, y: 0.37, w: 0.3, h: 0.28 }, bands: [0.86, 0.12] },
    colors: { edge: "#07150F", page: "#08211A", alt: "#0D2E24", ink: "#F1E7CC", soft: "#C5CBB4", accent: "#D9B65D", panelInk: "#F3DFA0", panelSoft: "#DCCB97", button: "#D9B65D", buttonInk: "#0B2018" },
    fonts: { url: g("family=Cormorant+Upright:wght@500;600&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500"), display: "'Cormorant Upright'", body: "'Cormorant Garamond'" },
    names: { max: 11, glyph: 0.5 },
    opening: "The wedding of",
    invitation: "With joy in our hearts, we invite you to share our wedding day",
    closing: "We can't wait to see you",
    events: "leaf",
    particles: "firefly",
  },
  "rustic-charm": {
    slug: "rustic-charm",
    art: { size: 146, left: 12, panel: { x: 0.265, y: 0.455, w: 0.49, h: 0.3 }, bands: [0.2, 0.8] },
    colors: { edge: "#2B1D14", page: "#FBF4E6", alt: "#EFE0C4", ink: "#4A3221", soft: "#6E513B", accent: "#8F5A1B", panelInk: "#FFF3D2", panelSoft: "#F6E2B8", button: "#5A3A22", buttonInk: "#FFF3D2" },
    fonts: { url: g("family=Great+Vibes&family=Lora:ital,wght@0,400;0,600;1,400"), display: "'Lora'", body: "'Lora'", names: "'Great Vibes'" },
    names: { max: 15, glyph: 0.42 },
    opening: "The wedding of",
    invitation: "With full hearts and open doors, we invite you to celebrate with our families",
    closing: "Come hungry, leave happy",
    events: "ticket",
    particles: "dust",
  },
  "crimson-silk": {
    slug: "crimson-silk",
    art: { size: 134, left: 17, panel: { x: 0.285, y: 0.285, w: 0.43, h: 0.43 }, bands: [0.1, 0.9], seal: true },
    colors: { edge: "#6E0813", page: "#4A0710", alt: "#5E0B16", ink: "#FBE9C6", soft: "#EBCFA4", accent: "#E5BC62", panelInk: "#FCE6AE", panelSoft: "#EFCF8C", button: "#E5BC62", buttonInk: "#43060E" },
    fonts: { url: g("family=Rozha+One&family=Mukta:wght@400;500;600"), display: "'Rozha One'", body: "'Mukta'" },
    names: { max: 9.5, glyph: 0.56 },
    opening: "शुभ विवाह",
    invitation: "With the blessings of our elders, we request the pleasure of your company",
    closing: "Your blessings are our greatest gift",
    events: "royal",
    particles: "dust",
  },
  "golden-glamour": {
    slug: "golden-glamour",
    art: { size: 164, left: 32, panel: { x: 0.36, y: 0.405, w: 0.28, h: 0.26 }, bands: [0.15, 0.86] },
    colors: { edge: "#0C0C0D", page: "#0C0C0D", alt: "#151517", ink: "#F4E8CB", soft: "#C9BD9F", accent: "#D8B25A", panelInk: "#F3D88F", panelSoft: "#D9C48F", button: "#D8B25A", buttonInk: "#0C0C0D" },
    fonts: { url: g("family=Poiret+One&family=Josefin+Sans:wght@300;400;600"), display: "'Poiret One'", body: "'Josefin Sans'" },
    names: { max: 9, glyph: 0.56 },
    opening: "The wedding of",
    invitation: "We request the pleasure of your company for an evening of celebration",
    closing: "Dress up. Stay late.",
    events: "deco",
    particles: "dust",
  },
  "vintage-bloom": {
    slug: "vintage-bloom",
    art: { size: 150, left: 25, panel: { x: 0.35, y: 0.3, w: 0.3, h: 0.39 }, bands: [0.82, 0.16] },
    colors: { edge: "#E3CFA6", page: "#F7EBD3", alt: "#EEDCBB", ink: "#4B3118", soft: "#6B4C2E", accent: "#8A5A2B", panelInk: "#573719", panelSoft: "#6B4A29", button: "#573719", buttonInk: "#F9EFD9" },
    fonts: { url: g("family=IM+Fell+English:ital@0;1"), display: "'IM Fell English'", body: "'IM Fell English'" },
    names: { max: 9.5, glyph: 0.5 },
    opening: "The wedding of",
    invitation: "With affection, we ask for the pleasure of your company",
    closing: "Yours, with love",
    events: "ledger",
    particles: "petal-sepia",
  },
  "lavender-haze": {
    slug: "lavender-haze",
    art: { size: 142, left: 21, panel: { x: 0.24, y: 0.32, w: 0.52, h: 0.36 }, bands: [0.88, 0.12] },
    colors: { edge: "#F3F0F8", page: "#F6F1FB", alt: "#E7DCF3", ink: "#42305C", soft: "#64527F", accent: "#7A53A6", panelInk: "#4E3275", panelSoft: "#5E4680", button: "#6B4699", buttonInk: "#FFFFFF" },
    fonts: { url: g("family=Parisienne&family=Raleway:wght@400;500;600"), display: "'Raleway'", body: "'Raleway'", names: "'Parisienne'" },
    names: { max: 15, glyph: 0.46 },
    opening: "The wedding of",
    invitation: "Two hearts, one promise, and a day we want to share with you",
    closing: "Come and dream with us",
    events: "cloud",
    particles: "petal-lilac",
  },
  "neon-nights": {
    slug: "neon-nights",
    art: { size: 150, left: 25.5, panel: { x: 0.3, y: 0.37, w: 0.42, h: 0.44 }, bands: [0.93, 0.13] },
    colors: { edge: "#0A0620", page: "#0B0518", alt: "#130A28", ink: "#F7ECFF", soft: "#C9B8E6", accent: "#5DF0F5", panelInk: "#FF7BE0", panelSoft: "#8FF5F8", button: "#FF4FD2", buttonInk: "#16031A" },
    fonts: { url: g("family=Tilt+Neon&family=Chakra+Petch:wght@400;500;600"), display: "'Tilt Neon'", body: "'Chakra Petch'" },
    names: { max: 12, glyph: 0.56 },
    opening: "The wedding of",
    invitation: "We're getting married, and we want you on the dance floor",
    closing: "Save your energy for the last song",
    events: "neon",
    particles: "confetti",
  },
  "ocean-breeze": {
    slug: "ocean-breeze",
    art: { size: 150, left: 25.5, panel: { x: 0.23, y: 0.13, w: 0.54, h: 0.34 }, bands: [0.62, 0.9] },
    colors: { edge: "#F1EFEB", page: "#F5FAFA", alt: "#DFF0F1", ink: "#1D4750", soft: "#41676F", accent: "#1F7683", panelInk: "#1B5F6C", panelSoft: "#3A6B74", button: "#1F7683", buttonInk: "#FFFFFF" },
    fonts: { url: g("family=Allura&family=Karla:wght@400;500;700"), display: "'Karla'", body: "'Karla'", names: "'Allura'" },
    names: { max: 17, glyph: 0.4 },
    opening: "The wedding of",
    invitation: "Come and celebrate with us as two families become one",
    closing: "See you soon",
    events: "postcard",
    particles: "none",
  },
  "winter-wonderland": {
    slug: "winter-wonderland",
    art: { size: 150, left: 25.5, panel: { x: 0.265, y: 0.24, w: 0.47, h: 0.5 }, bands: [0.88, 0.12] },
    colors: { edge: "#BCD2E6", page: "#F2F7FB", alt: "#DCE9F3", ink: "#1F3A54", soft: "#466480", accent: "#33658F", panelInk: "#1E456A", panelSoft: "#3B6080", button: "#24557F", buttonInk: "#FFFFFF" },
    fonts: { url: g("family=Marcellus&family=Mulish:wght@400;500;600"), display: "'Marcellus'", body: "'Mulish'" },
    names: { max: 13, glyph: 0.57 },
    opening: "The wedding of",
    invitation: "Come and share the warmth of our wedding day",
    closing: "We look forward to welcoming you",
    events: "frost",
    particles: "snow",
  },
  "blush-garden": {
    slug: "blush-garden",
    art: { size: 128, left: 14, panel: { x: 0.21, y: 0.31, w: 0.56, h: 0.38 }, bands: [0.84, 0.17] },
    colors: { edge: "#FBEDEC", page: "#FFF8F6", alt: "#FBE6E4", ink: "#55353A", soft: "#76535A", accent: "#A8505F", panelInk: "#8E3F4E", panelSoft: "#76535A", button: "#A8505F", buttonInk: "#FFFFFF" },
    fonts: { url: g("family=Pinyon+Script&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500"), display: "'Cormorant Garamond'", body: "'Cormorant Garamond'", names: "'Pinyon Script'" },
    names: { max: 16, glyph: 0.42 },
    opening: "The wedding of",
    invitation: "Together with our families, we invite you to share in our joy",
    closing: "Come and bless the couple",
    events: "petal",
    particles: "petal",
  },
  "midnight-palace": {
    slug: "midnight-palace",
    art: { size: 140, left: 20, drop: 28, panel: { x: 0.17, y: -0.33, w: 0.66, h: 0.36 }, bands: [0.86, 0.32] },
    colors: { edge: "#071230", page: "#0A1330", alt: "#101C42", ink: "#F7EBCF", soft: "#CFC7B4", accent: "#E8B863", panelInk: "#FBE3A9", panelSoft: "#EAD6A6", button: "#E8B863", buttonInk: "#0A1330" },
    fonts: { url: g("family=Cinzel:wght@400;500;600&family=Cormorant+Garamond:wght@500;600"), display: "'Cinzel'", body: "'Cormorant Garamond'" },
    names: { max: 12.5, glyph: 0.66 },
    opening: "The wedding of",
    invitation: "With folded hands, we request the honour of your presence",
    closing: "We look forward to welcoming you",
    events: "jharokha",
    particles: "dust",
  },
  "ethereal-ivory": {
    slug: "ethereal-ivory",
    art: { size: 162, left: 31, panel: { x: 0.27, y: 0.45, w: 0.46, h: 0.37 }, bands: [0.24] },
    colors: { edge: "#D8D1C5", page: "#FBFAF7", alt: "#EFEBE3", ink: "#35322C", soft: "#625C51", accent: "#7A6640", panelInk: "#3B362D", panelSoft: "#625C51", button: "#3B362D", buttonInk: "#FBFAF7" },
    fonts: { url: g("family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,500&family=Jost:wght@400;500"), display: "'Cormorant Garamond'", body: "'Jost'" },
    names: { max: 14, glyph: 0.48 },
    opening: "The wedding of",
    invitation: "We request the pleasure of your company as we begin our life together",
    closing: "With love and gratitude",
    events: "linen",
    particles: "none",
  },
} satisfies Record<string, AtelierTheme>;

export const isAtelier = (slug: string): slug is keyof typeof atelierThemes => slug in atelierThemes;
