import type { SupabaseClient } from "@supabase/supabase-js";

/** A Blob is a file picked just now. A string is one already saved online. */
export type MediaItem = Blob | string;

export interface StudioMedia {
  bride: MediaItem | null;
  groom: MediaItem | null;
  song: MediaItem | null;
  gallery: MediaItem[];
}

export const emptyMedia: StudioMedia = { bride: null, groom: null, song: null, gallery: [] };

/** Shrinks a phone photo to a size that opens fast on a guest's mobile data. */
export async function shrinkPhoto(file: File): Promise<Blob> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    throw new Error("We couldn't read that photo. Please use a JPG or PNG, or take a screenshot of it.");
  }
  const scale = Math.min(1, 1400 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d")!;
  context.fillStyle = "#fff"; // JPG has no transparency
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("We couldn't read that photo."))), "image/jpeg", 0.85),
  );
}

const SONG_TYPES: Record<string, string> = {
  "audio/mpeg": "mp3", "audio/mp3": "mp3", "audio/mp4": "m4a", "audio/x-m4a": "m4a", "audio/m4a": "m4a",
  "audio/aac": "aac", "audio/ogg": "ogg", "audio/wav": "wav", "audio/x-wav": "wav",
};
const SONG_MIME: Record<string, string> = { mp3: "audio/mpeg", m4a: "audio/mp4", aac: "audio/aac", ogg: "audio/ogg", wav: "audio/wav" };

export function checkSong(file: File): Blob {
  const ext = SONG_TYPES[file.type];
  if (!ext) throw new Error("Please choose an MP3 or M4A song.");
  if (file.size > 10 * 1024 * 1024) throw new Error("Please choose a song under 10 MB.");
  return new Blob([file], { type: SONG_MIME[ext] });
}

/** Picks a file name for everything new, so the order can be saved before the upload starts. */
export function planUploads(media: StudioMedia) {
  const stamp = Date.now();
  const uploads: { file: string; blob: Blob }[] = [];
  const place = (item: MediaItem | null, kind: string) => {
    if (!item || typeof item === "string") return item;
    const ext = kind === "song" ? SONG_TYPES[item.type] : "jpg";
    const file = `${kind}-${stamp}.${ext}`;
    uploads.push({ file, blob: item });
    return file;
  };
  return {
    media: {
      bride: place(media.bride, "bride"),
      groom: place(media.groom, "groom"),
      song: place(media.song, "song"),
      gallery: media.gallery.map((item, i) => place(item, `photo${i}`)),
    },
    uploads,
  };
}

export async function uploadAll(supabase: SupabaseClient, orderId: string, uploads: { file: string; blob: Blob }[]) {
  const results = await Promise.all(
    uploads.map(({ file, blob }) => supabase.storage.from("media").upload(`${orderId}/${file}`, blob, { contentType: blob.type, cacheControl: "31536000" })),
  );
  const failed = results.find((r) => r.error);
  if (failed) {
    console.error("Upload failed:", failed.error);
    throw new Error("Your photos could not be uploaded. Check your internet and try again. You have not been charged.");
  }
}
