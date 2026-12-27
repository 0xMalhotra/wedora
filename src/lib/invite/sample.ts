import { demoInvite } from "@/templates/demo";
import type { TemplateProps } from "@/templates/types";
import { draftToProps, type InviteDraft, type InviteMedia } from "./draft";

/** The customer's own details, with sample text only where something required is still empty. */
export function withSample(draft: InviteDraft, media: InviteMedia = {}): TemplateProps {
  const events = draft.events
    .filter((e) => e.name.trim())
    .map((e) => ({ ...e, date: e.date || draft.weddingDate || demoInvite.weddingDate, venue: e.venue || draft.venue }));
  // A lone, still empty "Wedding" is only the form's starting point
  const started = events.length > 1 || draft.events.some((e) => e.date || e.time || e.venue || e.dresscode) || Boolean(draft.weddingDate || draft.venue);
  return {
    ...draftToProps(draft, media),
    brideName: draft.brideName || demoInvite.brideName,
    groomName: draft.groomName || demoInvite.groomName,
    weddingDate: draft.weddingDate || demoInvite.weddingDate,
    venue: draft.venue || demoInvite.venue,
    venueCity: draft.venueCity || (draft.venue ? "" : demoInvite.venueCity),
    events: events.length && started ? events : demoInvite.events,
    isPreview: false,
  };
}
