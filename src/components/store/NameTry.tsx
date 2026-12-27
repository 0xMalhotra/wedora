"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import TemplateThumb from "@/components/shared/TemplateThumb";
import { loadDraft, saveDraft } from "@/components/studio/useDraft";
import { emptyMedia } from "@/components/studio/media";
import { emptyDraft, type InviteDraft } from "@/lib/invite/draft";
import { track } from "@/lib/track";
import LivePhone from "./LivePhone";
import SharePreview from "./SharePreview";

export interface Pick {
  slug: string;
  name: string;
}

/** Type two names, watch them appear in a real invitation, carry on with that design. */
export default function NameTry({ picks, title, sub, solo }: { picks: Pick[]; title: string; sub: string; solo?: boolean }) {
  const router = useRouter();
  const [chosen, setChosen] = useState(0);
  const [bride, setBride] = useState("");
  const [groom, setGroom] = useState("");
  const [saved, setSaved] = useState<InviteDraft>(emptyDraft);
  const pick = picks[chosen];
  const both = Boolean(bride.trim() && groom.trim());

  // Someone coming back finds their names already there, and an ad can open on the design it showed
  useEffect(() => {
    const wanted = picks.findIndex((p) => p.slug === new URLSearchParams(window.location.search).get("design"));
    loadDraft().then((s) => {
      if (wanted > 0) setChosen(wanted);
      if (!s) return;
      setSaved({ ...emptyDraft, ...s.draft });
      setBride((b) => b || s.draft.brideName);
      setGroom((g) => g || s.draft.groomName);
    });
  }, [picks]);
  useEffect(() => {
    if (both) track("names", pick.slug);
  }, [both, pick.slug]);

  const start = async (e: React.FormEvent) => {
    e.preventDefault();
    const old = await loadDraft();
    await saveDraft({ draft: { ...emptyDraft, ...old?.draft, brideName: bride.trim(), groomName: groom.trim() }, media: { ...emptyMedia, ...old?.media } });
    router.push(`/preview/${pick.slug}`);
  };

  return (
    <section className={solo ? "st-solo" : "st-hero"}>
      <div className="st-wrap">
        <div className="words">
          <h1>{title}</h1>
          <p className="sub">{sub}</p>
          <form className="st-try" onSubmit={start}>
            <div className="st-names">
              <label className="st-field">Bride&apos;s name<input value={bride} onChange={(e) => setBride(e.target.value)} maxLength={60} placeholder="Priya" autoComplete="off" /></label>
              <label className="st-field">Groom&apos;s name<input value={groom} onChange={(e) => setGroom(e.target.value)} maxLength={60} placeholder="Ashish" autoComplete="off" /></label>
            </div>
            <button type="submit" className="st-btn wide">Make this invitation <ArrowRight size={20} aria-hidden /></button>
            {solo && both ? (
              <SharePreview slug={pick.slug} draft={{ ...saved, brideName: bride, groomName: groom }} className="st-btn line wide">Send to your partner first</SharePreview>
            ) : (
              <p className="note">Free to try. Pay only when you like it.</p>
            )}
          </form>
          <div className="st-picks" role="group" aria-label="Choose a design to try">
            {picks.map((p, i) => (
              <button key={p.slug} type="button" className="st-pick" aria-pressed={i === chosen} onClick={() => setChosen(i)}>
                <span className="st-thumb"><TemplateThumb slug={p.slug} name={p.name} /></span>{p.name}
              </button>
            ))}
          </div>
        </div>
        <div className="stage"><LivePhone key={pick.slug} slug={pick.slug} name={pick.name} bride={bride} groom={groom} eager /></div>
      </div>
    </section>
  );
}
