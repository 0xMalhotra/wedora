import type { TemplateProps, WeddingEvent } from "../types";

/** "2027-02-14" → local midnight, so the day never shifts with the guest's time zone. */
export function parseDay(value?: string | null): Date | null {
  if (!value) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  const d = m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function formatDay(value?: string | null, options?: Intl.DateTimeFormatOptions): string {
  const d = parseDay(value);
  return d ? d.toLocaleDateString("en-IN", options ?? { day: "numeric", month: "long", year: "numeric" }) : "";
}

const WEDDING = /wedding|shaadi|shadi|vivah|phera|nikah|anand karaj/i;

export function findWeddingEvent(events: WeddingEvent[] = []) {
  return events.find((e) => WEDDING.test(e.name));
}

/** Exact start of the wedding in IST. Falls back to midnight when no time can be read. */
export function weddingMoment({ weddingDate, events }: Pick<TemplateProps, "weddingDate" | "events">): number | null {
  const event = findWeddingEvent(events);
  const day = /^\d{4}-\d{2}-\d{2}/.exec(event?.date || weddingDate || "")?.[0];
  if (!day) return null;
  const t = /(\d{1,2})(?:\s*[:.]\s*(\d{2}))?\s*(am|pm)?/i.exec(event?.time ?? "");
  let hour = t ? +t[1] : 0;
  const minute = t?.[2] ? +t[2] : 0;
  const half = t?.[3]?.toLowerCase();
  if (half === "pm" && hour < 12) hour += 12;
  if (half === "am" && hour === 12) hour = 0;
  if (hour > 23 || minute > 59) hour = 0;
  const pad = (n: number) => String(n).padStart(2, "0");
  return new Date(`${day}T${pad(hour)}:${pad(minute)}:00+05:30`).getTime();
}

export function mapsLink({ googleMapsLink, venue, venueCity }: Pick<TemplateProps, "googleMapsLink" | "venue" | "venueCity">) {
  if (googleMapsLink && /^https?:\/\//i.test(googleMapsLink)) return googleMapsLink;
  const query = [venue, venueCity].filter(Boolean).join(", ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** WhatsApp link to the family, or a phone link when only a phone number was given. */
export function rsvpLink({ rsvpWhatsApp, rsvpPhone, brideName, groomName }: TemplateProps): string | null {
  const digits = (rsvpWhatsApp ?? "").replace(/\D/g, "").replace(/^0+/, "");
  if (digits.length >= 10) {
    const number = digits.length === 10 ? `91${digits}` : digits;
    const text = `Namaste! We received the invitation for ${brideName} & ${groomName}'s wedding.\n\nWe will attend: Yes / No\nNumber of guests: `;
    return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
  }
  const phone = (rsvpPhone ?? "").replace(/[^\d+]/g, "");
  return phone.length >= 10 ? `tel:${phone}` : null;
}

export const initial = (name?: string) => (name?.trim().charAt(0) || "").toUpperCase();

/**
 * Font size in cqw (percent of the invitation's width) that keeps the longest
 * word on one line, whatever the names or the screen. Very long names shrink further.
 */
export function fitName(name: string, max: number, available = 84, glyph = 0.62) {
  const longest = Math.max(1, ...name.split(/\s+/).map((w) => w.length));
  const shrinkLong = Math.max(0.5, Math.min(1, 24 / name.length));
  return `${Math.min(max * shrinkLong, available / (longest * glyph)).toFixed(2)}cqw`;
}

/**
 * Size for the two big names on an opening screen. Each full name stays on one
 * line until that would make it too small to read. After that it may wrap.
 */
export function fitCouple(a: string, b: string, max: number, available = 82, glyph = 0.62) {
  const full = Math.max(a.length, b.length, 1);
  const word = Math.max(1, ...`${a} ${b}`.split(/\s+/).map((w) => w.length));
  const size = Math.min(max, Math.max(available / (full * glyph), 8), available / (word * glyph));
  return `${size.toFixed(2)}cqw`;
}
