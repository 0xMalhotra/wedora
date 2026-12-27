"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Music, VolumeX } from "lucide-react";
import type { TemplateProps } from "../types";
import { rsvpLink } from "./helpers";

export function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export function useCountdown(target: number | null) {
  // null until mounted: the server's clock and the guest's clock never match.
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  const left = target && now ? Math.max(0, target - now) : 0;
  return {
    ready: now !== null,
    over: now !== null && target !== null && left === 0,
    units: [
      { label: "Days", value: Math.floor(left / 86_400_000) },
      { label: "Hours", value: Math.floor(left / 3_600_000) % 24 },
      { label: "Minutes", value: Math.floor(left / 60_000) % 60 },
      { label: "Seconds", value: Math.floor(left / 1000) % 60 },
    ].map((u) => ({ ...u, text: now === null ? "--" : String(u.value).padStart(2, "0") })),
  };
}

/** Renders nothing on a real invitation when the family gave no RSVP number. */
export function RsvpButton({ invite, className, style }: { invite: TemplateProps; className?: string; style?: React.CSSProperties }) {
  const [tapped, setTapped] = useState(false);
  const href = rsvpLink(invite);
  if (!href && !invite.isPreview) return null;
  if (!href) {
    return (
      <button type="button" className={className} style={style} onClick={() => setTapped(true)}>
        {tapped ? "Replies reach your WhatsApp" : "RSVP on WhatsApp"}
      </button>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} style={style}>
      {href.startsWith("tel:") ? "Call to RSVP" : "RSVP on WhatsApp"}
    </a>
  );
}

/** Plays the couple's own song. Browsers only allow sound after a tap, so it starts on the first one. */
export function MusicButton({ src }: { src?: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!src) return;
    const start = (e: Event) => {
      if (button.current?.contains(e.target as Node)) return stop();
      audio.current?.play().then(stop).catch(() => {});
    };
    const stop = () => document.removeEventListener("click", start);
    document.addEventListener("click", start);
    return stop;
  }, [src]);

  if (!src) return null;
  return (
    <>
      <audio ref={audio} src={src} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button
        ref={button}
        type="button"
        aria-label={playing ? "Mute music" : "Play music"}
        onClick={() => (playing ? audio.current?.pause() : audio.current?.play().catch(() => {}))}
        className="fixed bottom-5 right-5 z-[60] flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-black/50 text-white backdrop-blur"
      >
        {playing ? <Music size={18} /> : <VolumeX size={18} />}
      </button>
    </>
  );
}

/** The couple's photos, two columns, each at its own height. Nothing when there are none. */
export function Gallery({ invite, className, title, style }: { invite: TemplateProps; className?: string; title: string; style?: React.CSSProperties }) {
  if (!invite.photos?.length) return null;
  return (
    <section className={className} style={style}>
      <h2>{title}</h2>
      <div style={{ columns: invite.photos.length === 1 ? 1 : 2, columnGap: 10, maxWidth: 720, margin: "0 auto" }}>
        {invite.photos.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={src} src={src} alt={`${invite.brideName} and ${invite.groomName}, photo ${i + 1}`} loading="lazy" style={{ width: "100%", display: "block", marginBottom: 10, breakInside: "avoid" }} />
        ))}
      </div>
    </section>
  );
}
