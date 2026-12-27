"use client";

import { useEffect, useRef, useState } from "react";
import TemplateThumb from "@/components/shared/TemplateThumb";
import { demoInvite } from "@/templates/demo";

/** A phone with the real invitation inside. Typed names show up in it at once. */
export default function LivePhone({ slug, name, bride = "", groom = "", eager }: { slug: string; name: string; bride?: string; groom?: string; eager?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [load, setLoad] = useState(Boolean(eager));
  const [ready, setReady] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setLoad(true);
      else setPlaying(false); // so the page scrolls normally when they come back
    }, { rootMargin: "120px" });
    if (box.current) seen.observe(box.current);
    const hear = (e: MessageEvent) => {
      if (e.source === frame.current?.contentWindow && e.data?.type === "RENDER_READY") setReady((n) => n + 1);
    };
    window.addEventListener("message", hear);
    return () => { seen.disconnect(); window.removeEventListener("message", hear); };
  }, []);

  useEffect(() => {
    if (!bride.trim() && !groom.trim()) return;
    frame.current?.contentWindow?.postMessage(
      { type: "UPDATE_PREVIEW", payload: { ...demoInvite, brideName: bride.trim() || demoInvite.brideName, groomName: groom.trim() || demoInvite.groomName, isPreview: false } },
      window.location.origin,
    );
  }, [bride, groom, ready]);

  return (
    <div className="st-phone" ref={box}>
      <div className="st-thumb"><TemplateThumb slug={slug} name={name} large /></div>
      {load && <iframe ref={frame} src={`/render/${slug}`} title={`${name} invitation`} data-wait={ready ? undefined : ""} onLoad={() => setReady((n) => n + 1)} tabIndex={playing ? 0 : -1} />}
      {!playing && <button type="button" className="cover" onClick={() => setPlaying(true)} aria-label={`Play with the ${name} invitation`}><span>Tap to play with it</span></button>}
    </div>
  );
}
