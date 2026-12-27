"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { NOTES, chime, createFlute, hush, loadFlute, stopFlute } from "./flute";

export const src = (name: string) => `/templates/radha-krishna/${name}.webp`;
/** A cut-out from the artwork. Decorative, so screen readers skip it. */
export const Cut = ({ n, className, style, lazy }: { n: string; className?: string; style?: React.CSSProperties; lazy?: boolean }) => (
  <img src={src(n)} alt="" aria-hidden className={className} style={style} loading={lazy ? "lazy" : undefined} draggable={false} />
);
export const Stars = () => <i className="rk-stars" aria-hidden />;
export const buzz = (ms = 12) => { try { navigator.vibrate?.(ms); } catch { /* not allowed here */ } };

/** Things that fly out when something is touched. Give it a new key to run it again. */
export function Burst({ kind, n = 18 }: { kind: "petal" | "butter" | "spark" | "feather"; n?: number }) {
  return (
    <span className={`rk-burst ${kind}`} aria-hidden>
      {Array.from({ length: n }, (_, i) => {
        const a = i * 2.39996, far = 18 + ((i * 29) % 26);
        const style = { "--x": `${(Math.cos(a) * far).toFixed(1)}cqw`, "--y": `${(Math.sin(a) * far - 8).toFixed(1)}cqw`, "--c": i % 4, animationDelay: `${(i % 5) * 0.03}s` } as React.CSSProperties;
        return kind === "feather" ? <img key={i} src={src("feather")} alt="" style={style} /> : <i key={i} style={style} data-c={i % 4} />;
      })}
    </span>
  );
}

/** The swing is a real pendulum: push it, or hold and let go. */
export function Swing() {
  const box = useRef<HTMLButtonElement>(null);
  const move = useRef({ angle: 0, speed: 0, held: false, from: 0, start: 0, dragged: 0 });
  const [pushes, setPushes] = useState(0);

  useEffect(() => {
    let frame = 0, last = 0;
    const tick = (now: number) => {
      const s = move.current, dt = Math.min(0.04, (now - last) / 1000 || 0.016);
      last = now;
      if (!s.held) {
        // gravity, air, and a breeze that never quite lets it stop
        s.speed += (-9.5 * s.angle - 0.34 * s.speed + 7 * Math.sin(now / 520)) * dt;
        s.angle += s.speed * dt;
      }
      box.current?.style.setProperty("rotate", `${s.angle.toFixed(3)}deg`);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const push = (way: number) => { move.current.speed += way * 34; chime("bell"); buzz(); setPushes((n) => n + 1); };
  return (
    <button
      type="button"
      ref={box}
      className="rk-swing"
      aria-label="Push the swing. Radha and Krishna sit on it, looking at the moon over the Yamuna"
      onPointerDown={(e) => { const s = move.current; s.held = true; s.from = e.clientX; s.start = s.angle; s.dragged = 0; e.currentTarget.setPointerCapture(e.pointerId); }}
      onPointerMove={(e) => { const s = move.current; if (!s.held) return; const d = e.clientX - s.from; s.dragged = Math.max(s.dragged, Math.abs(d)); const next = Math.max(-17, Math.min(17, s.start - d * 0.13)); s.speed = (next - s.angle) * 18; s.angle = next; }}
      onPointerUp={(e) => { const s = move.current; if (!s.held) return; s.held = false; const r = e.currentTarget.getBoundingClientRect(); if (s.dragged < 7) push(e.clientX < r.left + r.width / 2 ? -1 : 1); else setPushes((n) => n + 1); }}
      onPointerCancel={() => { move.current.held = false; }}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); push(1); } }}
    >
      <img src={src("couple")} alt="" draggable={false} />
      {pushes > 0 ? <Burst key={pushes} kind="petal" n={12} /> : <span className="rk-tip">Push the swing</span>}
    </button>
  );
}

/** A lotus bud that opens when touched. */
export function Bloom({ style }: { style: React.CSSProperties }) {
  const [open, setOpen] = useState(false);
  return (
    <button type="button" className="rk-bloom" data-open={open || undefined} style={style} aria-label="Open the lotus" onClick={() => { setOpen(!open); chime("drop"); buzz(8); }}>
      <Cut n="bud" /><Cut n="lotus" />
    </button>
  );
}

/** Krishna's flute. Seven notes bring the cow and the peacock to the river. */
export function FlutePlay() {
  const flute = useRef<ReturnType<typeof createFlute>>(null);
  const body = useRef<HTMLDivElement>(null);
  const [note, setNote] = useState(-1);
  const [count, setCount] = useState(0);
  const now = useRef(-1);
  useEffect(() => {
    const el = body.current;
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); loadFlute().catch(() => {}); } }, { rootMargin: "1200px" });
    if (el) near.observe(el);
    return () => { near.disconnect(); flute.current?.close(); flute.current = null; stopFlute(); };
  }, []);

  const sound = (i: number) => {
    flute.current ??= createFlute();
    if (i === now.current) return;
    now.current = i;
    hush(true);
    flute.current?.play(i);
    buzz(6);
    setNote(i);
    setCount((n) => n + 1);
  };
  const rest = () => { if (now.current < 0) return; flute.current?.rest(); hush(false); now.current = -1; setNote(-1); };
  const find = (x: number) => { const r = body.current!.getBoundingClientRect(); return Math.max(0, Math.min(6, Math.floor(((x - r.left) / r.width) * 7))); };
  const near = Math.min(1, count / 7);
  return (
    <section className="rk-play" style={{ "--n": near } as React.CSSProperties}>
      <Stars />
      <h2>Call them with the flute</h2>
      <p aria-live="polite">{near < 1 ? "Slide a finger along it, the way Krishna played for Vrindavan" : "They came running, just as they did for Krishna"}</p>
      <div className="rk-shore" aria-hidden>
        <Cut n="moon" lazy /><Cut n="hills" lazy /><Cut n="river" lazy />
        <Cut n="cow" className="rk-comes" lazy /><Cut n="peacock" className="rk-comes two" lazy /><Cut n="bank" lazy />
        {near === 1 && <Burst kind="petal" n={26} />}
        {note >= 0 && <span className="rk-swara" key={count} style={{ left: `${10 + note * 13.3}%` }} lang="hi">{NOTES[note][0]}</span>}
      </div>
      <div
        className="rk-bansuri" ref={body}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); sound(find(e.clientX)); }}
        onPointerMove={(e) => { if (now.current >= 0) sound(find(e.clientX)); }}
        onPointerUp={rest} onPointerCancel={rest} onLostPointerCapture={rest}
      >
        {NOTES.map(([name], i) => (
          <button key={name} type="button" lang="hi" aria-label={`Play ${name}`} data-on={note === i || undefined}
            onKeyDown={(e) => { if ((e.key === "Enter" || e.key === " ") && !e.repeat) { e.preventDefault(); sound(i); } }} onKeyUp={rest}><i />{name}</button>
        ))}
      </div>
    </section>
  );
}

type Piece = [art: string, left: number, bottom: number, width: number];
/** Shutters hide each scene until a guest opens them. After that the scene itself can be tapped. */
export function Window({ name, sky, pieces }: { name: string; sky: string; pieces: Piece[] }) {
  const [open, setOpen] = useState(false);
  const [taps, setTaps] = useState(0);
  const kind = ({ gold: "butter", green: "feather", night: "spark" } as const)[sky as "gold" | "green" | "night"] ?? "petal";
  const hint = { gold: "Break the butter pot", green: "Tap the peacock", night: "Light up the sky", rose: "Shower petals", dawn: "Shower petals" }[sky];
  const touch = () => {
    if (!open) { setOpen(true); chime("wood"); buzz(18); return; }
    setTaps((n) => n + 1);
    chime(sky === "gold" ? "pot" : "bell");
    buzz();
  };
  return (
    <button type="button" className="rk-view" data-open={open || undefined} onClick={touch} aria-label={open ? hint : `Open the window for ${name}`}>
      <span className={`rk-inside ${sky}`} aria-hidden>
        {sky === "night" && <Stars />}
        {pieces.map(([n, left, bottom, width], j) => {
          const star = j === pieces.length - 1;
          return <Cut key={star ? `${n}${taps}` : `${n}${j}`} n={star && taps && n === "matki" ? "matki-broken" : n} lazy className={star && taps ? "rk-kick" : n === "cow" || n === "peacock" ? "rk-nod" : undefined} style={{ left: `${left}%`, bottom: `${bottom}%`, width: `${width}%` }} />;
        })}
        {taps > 0 && <Burst key={taps} kind={kind} n={kind === "feather" ? 12 : 24} />}
        <Cut n="shutter" className="rk-leaf" lazy /><Cut n="shutter" className="rk-leaf right" lazy />
      </span>
      <Cut n="jharokha" className="rk-frame" lazy />
      {taps === 0 && <span className="rk-tip" key={String(open)}>{open ? hint : "Open the window"}</span>}
    </button>
  );
}

/** Guests row the wedding boat to the mandap on the far bank. */
export function Boat() {
  const [x, setX] = useState<number | null>(null);
  const [there, setThere] = useState(false);
  const grip = useRef({ on: false, from: 0, start: 0, width: 1 });
  const go = (to: number) => {
    const next = Math.max(-14, Math.min(38, to));
    setX(next);
    if (next >= 34 && !there) { setThere(true); chime("bell"); buzz(30); }
  };
  return (
    <>
      <button
        type="button" className="rk-boat" aria-label="Row the boat to the mandap" data-held={x !== null || undefined}
        style={x === null ? undefined : { left: `${x}%` }}
        onPointerDown={(e) => { const p = e.currentTarget.parentElement!.getBoundingClientRect(); const left = ((e.currentTarget.offsetLeft) / p.width) * 100; grip.current = { on: true, from: e.clientX, start: left, width: p.width }; setX(left); e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { const g = grip.current; if (g.on) go(g.start + ((e.clientX - g.from) / g.width) * 100); }}
        onPointerUp={() => { grip.current.on = false; }} onPointerCancel={() => { grip.current.on = false; }}
        onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go((x ?? 0) + (e.key === "ArrowRight" ? 6 : -6)); } }}
      ><Cut n="boat" lazy /></button>
      {there ? <><Burst kind="petal" n={28} /><span className="rk-tip rk-arrived">You have arrived!</span></> : <span className="rk-tip rk-row">Drag the boat to the mandap →</span>}
    </>
  );
}

/** The peacock shakes its feathers, the way they do before the rains. */
export function Dance() {
  const [n, setN] = useState(0);
  return (
    <button type="button" className="rk-dancer" aria-label="Make the peacock dance" onClick={() => { setN(n + 1); chime("bell"); buzz(20); }}>
      <span className={n ? "rk-shake" : undefined} key={n}>
        {Array.from({ length: 13 }, (_, i) => <Cut key={`b${i}`} n="feather" lazy style={{ "--a": (i - 6) * 14.5, "--h": 1, "--i": i } as React.CSSProperties} />)}
        {Array.from({ length: 10 }, (_, i) => <Cut key={`f${i}`} n="feather" lazy style={{ "--a": (i - 4.5) * 15.5, "--h": 0.72, "--i": i } as React.CSSProperties} />)}
        <Cut n="mor" className="rk-mor" lazy />
      </span>
      {n > 0 ? <Burst key={n} kind="spark" n={22} /> : <span className="rk-tip">Tap to make it dance</span>}
    </button>
  );
}

export function Cow() {
  const [n, setN] = useState(0);
  return (
    <button type="button" className="rk-cow" aria-label="Ring the cow's bell" onClick={() => { setN(n + 1); chime("bell"); buzz(); }}>
      <Cut key={n} n="cow" className={n ? "rk-kick" : "rk-nod"} lazy />
      {n > 0 && <Burst key={`b${n}`} kind="petal" n={12} />}
    </button>
  );
}
