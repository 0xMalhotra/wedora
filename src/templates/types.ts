// ═══════════════════════════════════════════════════════════
// Template Engine — Shared Types
// All templates receive data through these interfaces
// ═══════════════════════════════════════════════════════════

export interface WeddingEvent {
  id?: string;
  name: string;
  date: string;
  time: string;
  venue: string;
  description?: string;
  dresscode?: string;
  sortOrder?: number;
}

export interface TemplateProps {
  brideName: string;
  groomName: string;
  weddingDate: string;
  venue: string;
  venueCity?: string;
  googleMapsLink?: string;
  brideParentsNames?: string;
  groomParentsNames?: string;
  bridePhoto?: string;
  groomPhoto?: string;
  events: WeddingEvent[];
  photos: string[];
  music?: string;
  rsvpPhone?: string;
  rsvpWhatsApp?: string;
  isPreview?: boolean; // true when in live demo mode
}

export interface TemplateRegistryEntry {
  id: string;
  name: string;
  slug: string;
  price: number; // in INR (e.g., 2999)
  originalPrice?: number; // For strikethrough sale prices
  isNew?: boolean; // Just added: no ratings or crossed-out price until it has earned them
  badge?: string; // For exclusive offers (e.g. "Exclusive Offer")
  themeGradient: string;
  description: string;
  shortDescription: string;
  features: string[];
  categories: string[];
  supportedEvents: string[];
  hasMusic: boolean;
  hasGallery: boolean;
  hasRSVP: boolean;
  hasCountdown: boolean;
  deliveryDays: number;
  isActive: boolean;
  component: () => Promise<{ default: React.ComponentType<TemplateProps> }>;
}
