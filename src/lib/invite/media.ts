import type { InviteMedia } from "./draft";
import { MAX_GALLERY } from "./draft";

export const MEDIA_FILE = /^(bride|groom|song|photo\d)-\d{10,16}\.(jpg|mp3|m4a|aac|ogg|wav)$/;

const publicBase = () => `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/`;

/** Accepts only files inside this order's own folder. Anything else is dropped. */
export function cleanMedia(orderId: string, input: unknown): Required<InviteMedia> {
  const m = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const own = (value: unknown, kind: RegExp) => {
    if (typeof value !== "string") return null;
    const prefix = `${publicBase()}${orderId}/`;
    const file = value.startsWith(prefix) ? value.slice(prefix.length) : value;
    return MEDIA_FILE.test(file) && kind.test(file) ? prefix + file : null;
  };
  return {
    bride: own(m.bride, /^bride-.*jpg$/),
    groom: own(m.groom, /^groom-.*jpg$/),
    song: own(m.song, /^song-.*(mp3|m4a|aac|ogg|wav)$/),
    gallery: (Array.isArray(m.gallery) ? m.gallery : [])
      .slice(0, MAX_GALLERY)
      .map((v) => own(v, /^photo\d-.*jpg$/))
      .filter((v): v is string => Boolean(v)),
  };
}

export const mediaToRow = (m: InviteMedia) => ({
  bride_photo_url: m.bride ?? null,
  groom_photo_url: m.groom ?? null,
  music_url: m.song ?? null,
  gallery_urls: m.gallery ?? [],
});
