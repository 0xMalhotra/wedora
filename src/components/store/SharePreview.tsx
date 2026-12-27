"use client";

import { useState } from "react";
import { Check, Copy, Loader2, Send, X } from "lucide-react";
import type { InviteDraft } from "@/lib/invite/draft";
import { PREVIEW_DAYS } from "@/lib/invite/preview";
import { track } from "@/lib/track";

/** Makes a free link the couple can send to each other before paying. */
export default function SharePreview({ slug, draft, className, children }: { slug: string; draft: InviteDraft; className?: string; children: React.ReactNode }) {
  const [link, setLink] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const make = async () => {
    setError(null);
    if (!draft.brideName.trim() || !draft.groomName.trim()) return setError("Type both names first.");
    setBusy(true);
    try {
      const res = await fetch("/api/previews", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ templateSlug: slug, draft }) });
      const data = await res.json();
      if (!data.success) throw new Error(data.error);
      setLink(`${window.location.origin}/${data.link}`);
      track("shared", slug);
    } catch (e) {
      setError(e instanceof Error && e.message ? e.message : "We could not make the link. Please try again.");
    }
    setBusy(false);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link!);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Press and hold the link to copy it.");
    }
  };

  return (
    <>
      <button type="button" className={className} onClick={make} disabled={busy}>
        {busy ? <Loader2 size={19} className="animate-spin" aria-hidden /> : <Send size={19} aria-hidden />}{children}
      </button>
      {error && !link && <p role="alert" className="st-alert bad mt-2">{error}</p>}
      {link && (
        <div className="st-share" role="dialog" aria-modal="true" aria-label="Share your preview" onClick={(e) => { if (e.target === e.currentTarget) setLink(null); }} onKeyDown={(e) => { if (e.key === "Escape") setLink(null); }}>
          <div>
            <div className="flex items-start justify-between gap-4">
              <h2>Your preview link is ready</h2>
              <button type="button" autoFocus onClick={() => setLink(null)} aria-label="Close" className="-mr-2 -mt-2 flex h-11 w-11 flex-none items-center justify-center rounded-lg"><X size={23} /></button>
            </div>
            <p>Send it to your partner or parents. It is marked as a preview, works for {PREVIEW_DAYS} days and leaves out your photos.</p>
            <div className="url">{link.replace(/^https?:\/\//, "")}</div>
            <div className="rows">
              <a className="st-btn wide" target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${encodeURIComponent(`See how our wedding invitation could look:\n${link}`)}`}><Send size={19} aria-hidden /> Send on WhatsApp</a>
              <button type="button" className="st-btn line wide" onClick={copy}>{copied ? <Check size={19} aria-hidden /> : <Copy size={19} aria-hidden />}{copied ? "Copied" : "Copy link"}</button>
            </div>
            {error && <p role="alert">{error}</p>}
          </div>
        </div>
      )}
    </>
  );
}
