import type { TemplateProps, WeddingEvent } from "@/templates/types";

/** Everything a customer types. Photos and the song travel separately. */
export interface InviteDraft {
  brideName: string;
  groomName: string;
  weddingDate: string;
  venue: string;
  venueCity: string;
  googleMapsLink: string;
  brideParentsNames: string;
  groomParentsNames: string;
  rsvpWhatsApp: string;
  events: WeddingEvent[];
}

export const MAX_EVENTS = 10;
export const MAX_GALLERY = 6;

export const emptyDraft: InviteDraft = {
  brideName: "",
  groomName: "",
  weddingDate: "",
  venue: "",
  venueCity: "",
  googleMapsLink: "",
  brideParentsNames: "",
  groomParentsNames: "",
  rsvpWhatsApp: "",
  events: [{ name: "Wedding", date: "", time: "", venue: "", dresscode: "" }],
};

const text = (value: unknown, max: number) =>
  // Control characters are never typed on purpose, and break share cards
  typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max) : "";
const day = (value: unknown) => (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)) ? value : "");

/** Safe version of whatever the browser sent: known fields, sane lengths. */
export function cleanDraft(input: unknown): InviteDraft {
  const d = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const link = text(d.googleMapsLink, 1000);
  const events = Array.isArray(d.events) ? d.events : [];
  return {
    brideName: text(d.brideName, 60),
    groomName: text(d.groomName, 60),
    weddingDate: day(d.weddingDate),
    venue: text(d.venue, 120),
    venueCity: text(d.venueCity, 80),
    googleMapsLink: /^https?:\/\/\S+$/i.test(link) ? link : "",
    brideParentsNames: text(d.brideParentsNames, 160),
    groomParentsNames: text(d.groomParentsNames, 160),
    rsvpWhatsApp: text(d.rsvpWhatsApp, 20),
    events: events
      .slice(0, MAX_EVENTS)
      .map((e) => ({
        name: text(e?.name, 40),
        date: day(e?.date),
        time: text(e?.time, 20),
        venue: text(e?.venue, 120),
        dresscode: text(e?.dresscode, 60),
      }))
      .filter((e) => e.name),
  };
}

/** What still has to be filled in before this can be sold, in plain words. */
export function draftProblems(draft: InviteDraft): string[] {
  const d = cleanDraft(draft);
  const problems: string[] = [];
  if (!d.brideName) problems.push("Bride's name");
  if (!d.groomName) problems.push("Groom's name");
  if (!d.weddingDate) problems.push("Wedding date");
  if (!d.venue) problems.push("Venue");
  if (!d.venueCity) problems.push("City");
  if (!d.events.length) problems.push("At least one function");
  d.events.forEach((e) => {
    if (!e.date) problems.push(`Date for ${e.name}`);
  });
  const digits = d.rsvpWhatsApp.replace(/\D/g, "").replace(/^0+/, "");
  if (d.rsvpWhatsApp && (digits.length < 10 || digits.length > 15)) problems.push("A full WhatsApp number, or leave it empty");
  if (draft.googleMapsLink.trim() && !d.googleMapsLink) problems.push("A Google Maps link starting with https://");
  return problems;
}

const TITLES = /^(dr|er|ca|cs|adv|mr|mrs|ms|miss|smt|sh|shri|km|kumari|prof|capt|major|late)\.?$/i;

function linkName(name: string) {
  const words = name.normalize("NFKD").toLowerCase().split(/\s+/).filter((w) => !TITLES.test(w));
  return words.map((w) => w.replace(/[^a-z0-9]/g, "")).find((w) => w.length > 1) ?? "";
}

/** "Dr. Simran Kaur", "Arjun" → "simran-weds-arjun". Empty when the names have no Latin letters. */
export function linkFor(brideName: string, groomName: string) {
  const [bride, groom] = [linkName(brideName).slice(0, 30), linkName(groomName).slice(0, 30)];
  return bride && groom ? `${bride}-weds-${groom}` : "";
}

export interface InviteMedia {
  bride?: string | null;
  groom?: string | null;
  song?: string | null;
  gallery?: string[];
}

export function draftToProps(draft: InviteDraft, media: InviteMedia = {}): TemplateProps {
  return {
    ...draft,
    photos: media.gallery ?? [],
    bridePhoto: media.bride ?? undefined,
    groomPhoto: media.groom ?? undefined,
    music: media.song ?? undefined,
  };
}

export function draftToRow(d: InviteDraft) {
  return {
    bride_name: d.brideName,
    groom_name: d.groomName,
    wedding_date: d.weddingDate || null,
    venue_name: d.venue || null,
    venue_city: d.venueCity || null,
    google_maps_link: d.googleMapsLink || null,
    bride_parents_names: d.brideParentsNames || null,
    groom_parents_names: d.groomParentsNames || null,
    rsvp_whatsapp: d.rsvpWhatsApp || null,
    events_json: JSON.stringify(d.events),
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function rowToDraft(row: any): { draft: InviteDraft; media: InviteMedia } {
  let events: WeddingEvent[] = [];
  try {
    events = JSON.parse(row.events_json || "[]");
  } catch {
    // An unreadable list should not take the whole invitation down
  }
  return {
    draft: {
      brideName: row.bride_name ?? "",
      groomName: row.groom_name ?? "",
      weddingDate: row.wedding_date ?? "",
      venue: row.venue_name ?? "",
      venueCity: row.venue_city ?? "",
      googleMapsLink: row.google_maps_link ?? "",
      brideParentsNames: row.bride_parents_names || row.bride_parents || "",
      groomParentsNames: row.groom_parents_names || row.groom_parents || "",
      rsvpWhatsApp: row.rsvp_whatsapp || row.rsvp_phone || "",
      events,
    },
    media: { bride: row.bride_photo_url, groom: row.groom_photo_url, song: row.music_url, gallery: row.gallery_urls ?? [] },
  };
}
