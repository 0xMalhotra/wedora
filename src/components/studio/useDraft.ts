"use client";

import { useEffect, useRef, useState } from "react";
import { emptyDraft, type InviteDraft } from "@/lib/invite/draft";
import { emptyMedia, type StudioMedia } from "./media";

export interface SavedDraft {
  draft: InviteDraft;
  media: StudioMedia;
}

// IndexedDB rather than localStorage: it can hold photos and a song, so the
// draft survives a refresh, a closed tab and the trip through Google sign-in.
function store(mode: IDBTransactionMode) {
  return new Promise<IDBObjectStore>((resolve, reject) => {
    const open = indexedDB.open("wedora", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("drafts");
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const tx = open.result.transaction("drafts", mode);
      tx.oncomplete = () => open.result.close();
      resolve(tx.objectStore("drafts"));
    };
  });
}

const run = <T,>(request: IDBRequest<T>) =>
  new Promise<T>((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

/** One draft for the whole shop: switching designs keeps the couple's details. */
export async function loadDraft(): Promise<SavedDraft | null> {
  try {
    return (await run<SavedDraft | undefined>((await store("readonly")).get("current"))) ?? null;
  } catch {
    return null; // Private windows can refuse storage. The editor still works.
  }
}

export async function saveDraft(saved: SavedDraft) {
  try {
    await run((await store("readwrite")).put(saved, "current"));
    return true;
  } catch {
    return false;
  }
}

export async function clearDraft() {
  try {
    await run((await store("readwrite")).delete("current"));
  } catch {
    // Nothing to clear
  }
}

/** Editor state. With `autosave`, it loads the saved draft and keeps it up to date. */
export function useDraft(initial: SavedDraft | null, autosave: boolean) {
  const [state, setState] = useState<SavedDraft>(initial ?? { draft: emptyDraft, media: emptyMedia });
  const [ready, setReady] = useState(!autosave);
  const latest = useRef(state);
  useEffect(() => {
    latest.current = state;
  }, [state]);

  useEffect(() => {
    if (!autosave) return;
    loadDraft().then((saved) => {
      if (saved) setState({ draft: { ...emptyDraft, ...saved.draft }, media: { ...emptyMedia, ...saved.media } });
      setReady(true);
    });
  }, [autosave]);

  useEffect(() => {
    if (!autosave || !ready) return;
    const id = setTimeout(() => saveDraft(state), 400);
    return () => clearTimeout(id);
  }, [autosave, ready, state]);

  return { ...state, ready, latest, setState };
}
