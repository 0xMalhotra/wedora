/** Counts how far visitors get. Holds a random number for this visit only, never who they are. */
export const STEPS = ["visit", "names", "editor", "shared", "checkout", "pay", "paid"] as const;
export type Step = (typeof STEPS)[number];

const KEY = "wedora-visit";

interface Visit {
  id: string;
  source: string;
  done: string[];
}

function whereFrom() {
  const tag = new URLSearchParams(window.location.search).get("utm_source");
  if (tag) return tag;
  try {
    const host = new URL(document.referrer).hostname.replace(/^(www|l|m|lm)\./, "");
    if (host && host !== window.location.hostname) return host;
  } catch {
    // Opened directly, or from an app that says nothing
  }
  return "direct";
}

function current(): Visit | null {
  try {
    const saved = sessionStorage.getItem(KEY);
    if (saved) return JSON.parse(saved);
    const visit = { id: crypto.randomUUID(), source: whereFrom().toLowerCase().slice(0, 40), done: [] };
    sessionStorage.setItem(KEY, JSON.stringify(visit));
    return visit;
  } catch {
    return null; // Storage is off: this visit goes uncounted
  }
}

/** The visit's random number, so a payment can be matched to the link that brought it. */
export const visitTag = () => {
  const v = typeof window === "undefined" ? null : current();
  return v ? { visitor: v.id, source: v.source } : null;
};

export function track(step: Step, design?: string) {
  if (typeof window === "undefined" || navigator.webdriver) return;
  const visit = current();
  if (!visit || visit.done.includes(step)) return;
  visit.done.push(step);
  try {
    sessionStorage.setItem(KEY, JSON.stringify(visit));
  } catch {
    // Fine: at worst a step is sent twice, and visitors are counted once
  }
  const body = JSON.stringify({ visitor: visit.id, source: visit.source, step, design });
  if (!navigator.sendBeacon?.("/api/visits", new Blob([body], { type: "application/json" }))) {
    fetch("/api/visits", { method: "POST", body, headers: { "Content-Type": "application/json" }, keepalive: true }).catch(() => {});
  }
}
