"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ExternalLink, ImagePlus, Monitor, Music, Plus, Smartphone, Trash2, X } from "lucide-react";
import { draftProblems, draftToProps, MAX_EVENTS, MAX_GALLERY, type InviteDraft } from "@/lib/invite/draft";
import { demoInvite } from "@/templates/demo";
import type { TemplateProps, WeddingEvent } from "@/templates/types";
import { checkSong, shrinkPhoto, type MediaItem, type StudioMedia } from "./media";
import { useDraft, type SavedDraft } from "./useDraft";

const SUGGESTED = ["Engagement", "Haldi", "Mehendi", "Sangeet", "Wedding", "Reception"];

interface StudioProps {
  templateSlug: string;
  title: string;
  subtitle: string;
  /** A saved invitation being edited. Leave out for a new one, which autosaves on this device. */
  initial?: SavedDraft;
  actionLabel: string;
  onAction: (saved: SavedDraft) => Promise<void>;
  liveLink?: string | null;
}

// "18:30" (what a time field holds) ↔ "6:30 PM" (what guests read)
function toField(time: string) {
  const m = /^(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?$/i.exec(time.trim());
  if (!m) return "";
  let h = +m[1];
  if (/pm/i.test(m[3] ?? "") && h < 12) h += 12;
  if (/am/i.test(m[3] ?? "") && h === 12) h = 0;
  return `${String(h).padStart(2, "0")}:${m[2] ?? "00"}`;
}
function toLabel(value: string) {
  const m = /^(\d{2}):(\d{2})$/.exec(value);
  return m ? `${+m[1] % 12 || 12}:${m[2]} ${+m[1] < 12 ? "AM" : "PM"}` : "";
}

/** Links the preview can show for files that exist only on this device so far. */
function usePreviewMedia(media: StudioMedia) {
  const [urls, setUrls] = useState<{ bride?: string; groom?: string; song?: string; gallery: string[] }>({ gallery: [] });
  useEffect(() => {
    const made: string[] = [];
    const link = (item: MediaItem | null) => {
      if (!item) return undefined;
      if (typeof item === "string") return item;
      const url = URL.createObjectURL(item);
      made.push(url);
      return url;
    };
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUrls({ bride: link(media.bride), groom: link(media.groom), song: link(media.song), gallery: media.gallery.map((g) => link(g)!) });
    return () => made.forEach((url) => URL.revokeObjectURL(url));
  }, [media]);
  return urls;
}

/** The customer's own details, with sample text only where something required is still empty. */
function previewProps(draft: InviteDraft, media: ReturnType<typeof usePreviewMedia>): TemplateProps {
  const events = draft.events
    .filter((e) => e.name.trim())
    .map((e) => ({ ...e, date: e.date || draft.weddingDate || demoInvite.weddingDate, venue: e.venue || draft.venue }));
  return {
    ...draftToProps(draft, media),
    brideName: draft.brideName || demoInvite.brideName,
    groomName: draft.groomName || demoInvite.groomName,
    weddingDate: draft.weddingDate || demoInvite.weddingDate,
    venue: draft.venue || demoInvite.venue,
    venueCity: draft.venueCity || (draft.venue ? "" : demoInvite.venueCity),
    events: events.length ? events : demoInvite.events,
    isPreview: false,
  };
}

function Section({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className="border-b border-border px-5 py-6">
      <h2 className="font-heading text-lg font-semibold text-foreground">{title}</h2>
      {hint && <p className="mt-1 text-sm text-muted-foreground">{hint}</p>}
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

function Field({ id, label, ...input }: { id: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">{label}</label>
      <input
        id={id}
        {...input}
        className="block h-12 w-full min-w-0 border border-border bg-background px-3 text-base text-foreground outline-none placeholder:text-muted-foreground/70 focus:border-gold focus:ring-1 focus:ring-gold"
      />
    </div>
  );
}

function PhotoPicker({ label, src, onPick, onRemove }: { label: string; src?: string; onPick: (files: File[]) => void; onRemove: () => void }) {
  return (
    <div className="relative">
      <label className="flex aspect-[3/4] w-full cursor-pointer flex-col items-center justify-center gap-2 overflow-hidden border border-dashed border-border bg-muted/50 text-center text-sm text-muted-foreground focus-within:ring-2 focus-within:ring-gold hover:border-gold">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={label} className="h-full w-full object-cover" />
        ) : (
          <>
            <ImagePlus size={20} aria-hidden />
            {label}
          </>
        )}
        <input
          type="file"
          accept="image/*"
          aria-label={src ? `Change ${label}` : `Add ${label}`}
          className="sr-only"
          onChange={(e) => {
            onPick([...(e.target.files ?? [])]);
            e.target.value = "";
          }}
        />
      </label>
      {src && (
        <button type="button" onClick={onRemove} aria-label={`Remove ${label}`} className="absolute right-1 top-1 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white">
          <X size={16} />
        </button>
      )}
    </div>
  );
}

export default function InviteStudio({ templateSlug, title, subtitle, initial, actionLabel, onAction, liveLink }: StudioProps) {
  const { draft, media, ready, setState } = useDraft(initial ?? null, !initial);
  const urls = usePreviewMedia(media);
  const iframe = useRef<HTMLIFrameElement>(null);
  const [frameReady, setFrameReady] = useState(false);
  const [tab, setTab] = useState<"edit" | "preview">("preview");
  const [wide, setWide] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ text: string; good?: boolean } | null>(null);

  const set = <K extends keyof InviteDraft>(key: K, value: InviteDraft[K]) => {
    setMessage(null);
    setState((s) => {
      const next = { ...s.draft, [key]: value };
      // The main ceremony is nearly always on the wedding date, so fill it in once
      if (key === "weddingDate") {
        next.events = next.events.map((e) => (/wedding|shaadi/i.test(e.name) && (!e.date || e.date === s.draft.weddingDate) ? { ...e, date: value as string } : e));
      }
      return { ...s, draft: next };
    });
  };
  const setMedia = (change: (m: StudioMedia) => StudioMedia) => {
    setMessage(null);
    setState((s) => ({ ...s, media: change(s.media) }));
  };
  const setEvent = (index: number, change: Partial<WeddingEvent>) =>
    set("events", draft.events.map((e, i) => (i === index ? { ...e, ...change } : e)));
  const addEvent = (name: string) =>
    set("events", [...draft.events, { name, date: /wedding|reception/i.test(name) ? draft.weddingDate : "", time: "", venue: "", dresscode: "" }]);

  const pick = async (work: () => Promise<void>) => {
    try {
      await work();
    } catch (error) {
      setMessage({ text: error instanceof Error ? error.message : "That file didn't work. Please try another." });
    }
  };

  const touched = useMemo(() => {
    const { events, ...rest } = draft;
    return Object.values(rest).some(Boolean) || events.length > 1 || events.some((e) => e.date || e.time || e.venue) || Boolean(media.bride || media.groom || media.song || media.gallery.length);
  }, [draft, media]);
  const problems = draftProblems(draft);

  // ── Preview ──
  useEffect(() => {
    const listen = (e: MessageEvent) => {
      if (e.origin === window.location.origin && e.data?.type === "RENDER_READY") setFrameReady((r) => !r);
    };
    window.addEventListener("message", listen);
    return () => window.removeEventListener("message", listen);
  }, []);
  // Sent on every change, and again whenever the invitation says it has loaded.
  // That message can arrive before this page is listening, so never wait for it.
  useEffect(() => {
    if (!ready || !touched) return;
    iframe.current?.contentWindow?.postMessage({ type: "UPDATE_PREVIEW", payload: previewProps(draft, urls) }, window.location.origin);
  }, [draft, urls, ready, touched, frameReady]);

  const act = async () => {
    if (problems.length) {
      setTab("edit");
      setMessage({ text: `Still needed: ${problems.join(", ")}.` });
      return;
    }
    setBusy(true);
    setMessage(null);
    try {
      await onAction({ draft, media });
      if (initial) setMessage({ text: "Saved. Your guests see the changes now.", good: true });
    } catch (error) {
      setMessage({ text: error instanceof Error ? error.message : "Something went wrong. Please try again." });
    }
    setBusy(false);
  };

  return (
    <div className="flex h-[calc(100svh-4rem)] flex-col bg-background md:h-[calc(100svh-5rem)] lg:flex-row">
      {/* ── Form ── */}
      <div className={`min-h-0 flex-1 flex-col lg:flex lg:w-[420px] lg:flex-none lg:border-r lg:border-border ${tab === "edit" ? "flex" : "hidden"}`}>
        <div className="min-h-0 flex-1 overflow-y-auto lg:pb-24" data-lenis-prevent>
          <header className="border-b border-border px-5 py-5">
            <h1 className="font-heading text-2xl font-semibold text-foreground">{title}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
          </header>

          <Section title="The couple">
            <Field id="bride" label="Bride's name" value={draft.brideName} maxLength={60} onChange={(e) => set("brideName", e.target.value)} placeholder="Simran" autoComplete="off" />
            <Field id="groom" label="Groom's name" value={draft.groomName} maxLength={60} onChange={(e) => set("groomName", e.target.value)} placeholder="Arjun" autoComplete="off" />
            <Field id="bride-parents" label="Bride's parents (optional)" value={draft.brideParentsNames} maxLength={160} onChange={(e) => set("brideParentsNames", e.target.value)} placeholder="Smt. Asha & Sh. Rajesh Sharma" autoComplete="off" />
            <Field id="groom-parents" label="Groom's parents (optional)" value={draft.groomParentsNames} maxLength={160} onChange={(e) => set("groomParentsNames", e.target.value)} placeholder="Smt. Meena & Sh. Suresh Verma" autoComplete="off" />
          </Section>

          <Section title="Date and place">
            <Field id="date" label="Wedding date" type="date" value={draft.weddingDate} onChange={(e) => set("weddingDate", e.target.value)} />
            <Field id="venue" label="Venue" value={draft.venue} maxLength={120} onChange={(e) => set("venue", e.target.value)} placeholder="Raj Palace Banquet" autoComplete="off" />
            <Field id="city" label="City" value={draft.venueCity} maxLength={80} onChange={(e) => set("venueCity", e.target.value)} placeholder="Jaipur, Rajasthan" autoComplete="off" />
            <Field id="maps" label="Google Maps link (optional)" type="url" value={draft.googleMapsLink} onChange={(e) => set("googleMapsLink", e.target.value)} placeholder="https://maps.app.goo.gl/..." autoComplete="off" />
          </Section>

          <Section title="Functions" hint="Each one gets its own card. An empty venue means the main venue.">
            {draft.events.map((event, i) => (
              <div key={i} className="space-y-3 border border-border p-4">
                <div className="flex items-end gap-2">
                  <div className="min-w-0 flex-1">
                    <Field id={`event-${i}`} label="Function" value={event.name} maxLength={40} onChange={(e) => setEvent(i, { name: e.target.value })} placeholder="Haldi" autoComplete="off" />
                  </div>
                  <button type="button" onClick={() => set("events", draft.events.filter((_, x) => x !== i))} aria-label={`Remove ${event.name || "function"}`} className="flex h-12 w-12 flex-none items-center justify-center border border-border text-muted-foreground hover:text-destructive">
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Field id={`event-date-${i}`} label="Date" type="date" value={event.date} onChange={(e) => setEvent(i, { date: e.target.value })} />
                  <Field id={`event-time-${i}`} label="Time" type="time" value={toField(event.time)} onChange={(e) => setEvent(i, { time: toLabel(e.target.value) })} />
                </div>
                <Field id={`event-venue-${i}`} label="Venue (optional)" value={event.venue} maxLength={120} onChange={(e) => setEvent(i, { venue: e.target.value })} placeholder={draft.venue || "Same as the wedding"} autoComplete="off" />
                <Field id={`event-dress-${i}`} label="Dress code (optional)" value={event.dresscode ?? ""} maxLength={60} onChange={(e) => setEvent(i, { dresscode: e.target.value })} placeholder="Yellow" autoComplete="off" />
              </div>
            ))}
            {draft.events.length < MAX_EVENTS && (
              <div className="flex flex-wrap gap-2">
                {SUGGESTED.filter((name) => !draft.events.some((e) => e.name.trim().toLowerCase() === name.toLowerCase())).map((name) => (
                  <button key={name} type="button" onClick={() => addEvent(name)} className="flex h-11 items-center gap-1.5 border border-border px-3 text-sm text-foreground hover:border-gold">
                    <Plus size={14} aria-hidden /> {name}
                  </button>
                ))}
                <button type="button" onClick={() => addEvent("")} className="flex h-11 items-center gap-1.5 border border-border px-3 text-sm text-foreground hover:border-gold">
                  <Plus size={14} aria-hidden /> Other
                </button>
              </div>
            )}
          </Section>

          <Section title="Photos" hint="Optional. Clear, upright photos look best.">
            <div className="grid grid-cols-2 gap-3">
              {(["bride", "groom"] as const).map((who) => (
                <PhotoPicker
                  key={who}
                  label={who === "bride" ? "Bride" : "Groom"}
                  src={urls[who]}
                  onPick={([file]) => file && pick(async () => { const photo = await shrinkPhoto(file); setMedia((m) => ({ ...m, [who]: photo })); })}
                  onRemove={() => setMedia((m) => ({ ...m, [who]: null }))}
                />
              ))}
            </div>
            <p className="text-sm font-medium text-foreground">Gallery, up to {MAX_GALLERY} photos</p>
            <div className="grid grid-cols-3 gap-3">
              {urls.gallery.map((src, i) => (
                <PhotoPicker
                  key={src}
                  label={`Photo ${i + 1}`}
                  src={src}
                  onPick={([file]) => file && pick(async () => { const photo = await shrinkPhoto(file); setMedia((m) => ({ ...m, gallery: m.gallery.map((g, x) => (x === i ? photo : g)) })); })}
                  onRemove={() => setMedia((m) => ({ ...m, gallery: m.gallery.filter((_, x) => x !== i) }))}
                />
              ))}
              {media.gallery.length < MAX_GALLERY && (
                <PhotoPicker
                  label="Add photo"
                  onPick={([file]) => file && pick(async () => { const photo = await shrinkPhoto(file); setMedia((m) => ({ ...m, gallery: [...m.gallery, photo].slice(0, MAX_GALLERY) })); })}
                  onRemove={() => {}}
                />
              )}
            </div>
          </Section>

          <Section title="Song" hint="Optional. It starts when a guest first taps the screen.">
            <div className="flex gap-2">
              <label className="flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 border border-border text-sm text-foreground focus-within:ring-2 focus-within:ring-gold hover:border-gold">
                <Music size={16} aria-hidden /> {media.song ? "Song added. Change it" : "Choose a song (MP3, up to 10 MB)"}
                <input
                  type="file"
                  accept="audio/mpeg,audio/mp4,audio/x-m4a,audio/aac,audio/ogg,audio/wav,.mp3,.m4a"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    e.target.value = "";
                    if (file) pick(async () => { const song = checkSong(file); setMedia((m) => ({ ...m, song })); });
                  }}
                />
              </label>
              {media.song && (
                <button type="button" onClick={() => setMedia((m) => ({ ...m, song: null }))} aria-label="Remove song" className="flex h-12 w-12 items-center justify-center border border-border text-muted-foreground">
                  <Trash2 size={18} />
                </button>
              )}
            </div>
          </Section>

          <Section title="RSVP" hint="Guests' replies come to this WhatsApp number. Leave it empty for no RSVP button.">
            <Field id="rsvp" label="WhatsApp number (optional)" type="tel" inputMode="tel" value={draft.rsvpWhatsApp} maxLength={20} onChange={(e) => set("rsvpWhatsApp", e.target.value)} placeholder="98XXX XXXXX" />
          </Section>
        </div>
      </div>

      {/* ── Preview: always mounted, so it is ready when the tab is opened ── */}
      <div className={`relative min-h-0 flex-1 flex-col items-center bg-muted lg:flex lg:p-5 ${tab === "preview" ? "flex" : "hidden"}`}>
        <div className="mb-3 hidden gap-1 lg:flex">
          {([[false, Smartphone, "Phone view"], [true, Monitor, "Computer view"]] as const).map(([value, Icon, label]) => (
            <button key={label} type="button" onClick={() => setWide(value)} aria-label={label} aria-pressed={wide === value} className={`flex h-10 w-10 items-center justify-center ${wide === value ? "bg-foreground text-background" : "text-muted-foreground"}`}>
              <Icon size={17} />
            </button>
          ))}
        </div>
        <iframe
          ref={iframe}
          src={`/render/${templateSlug}`}
          title="Your invitation"
          allow="autoplay"
          className={`min-h-0 w-full flex-1 border-0 bg-background lg:shadow-2xl ${wide ? "" : "lg:max-w-[400px] lg:rounded-[28px]"}`}
        />
      </div>

      {/* ── Bottom bar ── */}
      <div className="flex-none border-t border-border bg-background p-3 lg:fixed lg:bottom-0 lg:left-0 lg:z-40 lg:w-[420px] lg:border-r">
        {message && (
          <p role="status" className={`mb-2 text-sm ${message.good ? "text-emerald-700 dark:text-emerald-400" : "text-red-700 dark:text-red-400"}`}>{message.text}</p>
        )}
        <div className="flex gap-2">
          <button type="button" onClick={() => setTab(tab === "edit" ? "preview" : "edit")} className="h-12 flex-1 border border-foreground px-3 text-sm font-semibold text-foreground lg:hidden">
            {tab === "edit" ? "See invitation" : touched ? "Edit details" : "Add your details"}
          </button>
          {liveLink && (
            <a href={`/${liveLink}`} target="_blank" rel="noopener noreferrer" aria-label="Open the live invitation" className="flex h-12 w-12 flex-none items-center justify-center border border-border text-foreground">
              <ExternalLink size={18} />
            </a>
          )}
          <button type="button" onClick={act} disabled={busy || !ready} className="btn-gold h-12 flex-1 px-3 text-sm font-semibold disabled:opacity-60">
            {busy ? "Please wait..." : actionLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
