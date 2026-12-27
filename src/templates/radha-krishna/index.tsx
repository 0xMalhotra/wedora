"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import type { TemplateProps } from "../types";
import { fitCouple, fitName, formatDay, mapsLink, weddingMoment } from "../shared/helpers";
import { Gallery, Reveal, RsvpButton, useCountdown } from "../shared/Interactive";
import { playFlute } from "./flute";
import "../shared/stage.css";
import "./vrindavan.css";

const src = (name: string) => `/templates/radha-krishna/${name}.webp`;
/** A cut-out from the artwork. Decorative, so screen readers skip it. */
const Cut = ({ n, className, style, lazy }: { n: string; className?: string; style?: React.CSSProperties; lazy?: boolean }) => (
  <img src={src(n)} alt="" aria-hidden className={className} style={style} loading={lazy ? "lazy" : undefined} draggable={false} />
);
const Stars = () => <i className="rk-stars" aria-hidden />;

type Piece = [art: string, left: number, bottom: number, width: number, flip?: boolean];
/** What guests see through each window. Positions are percent of the window. */
const VIEWS: [RegExp, string, Piece[]][] = [
  [/haldi|pithi|ubtan|mangal ?snan/i, "gold", [["bank", -8, -14, 116], ["matki", 12, 30, 76]]],
  [/mehe?ndi|henna/i, "green", [["hills", -10, 2, 125], ["bank", -8, -16, 116], ["peacock", 0, 9, 88]]],
  [/sangeet|garba|raas|dance|cocktail|music|dj/i, "night", [["moon", 18, 26, 74], ["hills", -16, 6, 130], ["river", -4, -52, 112], ["couple", 24, 4, 56]]],
  [/wedding|shaadi|shadi|vivah|phera|kalyanam|muhurt/i, "rose", [["hills", -20, 6, 140], ["bank", -8, -20, 116], ["mandap", 10, 8, 80]]],
  [/reception|dinner|party/i, "night", [["moon", 48, 44, 52], ["hills", -4, 18, 125], ["river", -4, -40, 112], ["lotus", 6, 4, 40], ["lotus", 56, 12, 28]]],
  [/engage|sagai|ring|roka/i, "dawn", [["cloud", 6, 62, 56], ["hills", -30, 18, 140], ["river", -4, -42, 112], ["lotus", 2, 4, 52], ["lotus", 46, 4, 52]]],
];
const PLAIN: [string, Piece[]] = ["dawn", [["cloud", 40, 66, 50], ["hills", -8, 3, 125], ["bank", -8, -16, 116], ["cow", 10, 7, 80]]];

export default function RadhaKrishna(props: TemplateProps) {
  const { venue, venueCity, weddingDate, events, brideParentsNames, groomParentsNames, bridePhoto, groomPhoto } = props;
  const brideName = props.brideName || "Bride";
  const groomName = props.groomName || "Groom";
  const [songs, setSongs] = useState(0);
  const scene = useRef<HTMLElement>(null);
  const water = useRef<HTMLElement>(null);
  const fan = useRef<HTMLDivElement>(null);
  const clock = useCountdown(weddingMoment(props));

  // --t runs 0 to 1 as guests walk through the arch, --b as the boat crosses, --f as the fan opens
  useEffect(() => {
    let frame = 0;
    const clamp = (n: number) => Math.min(1, Math.max(0, n)).toFixed(4);
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const a = scene.current, b = water.current, c = fan.current;
      if (a) a.style.setProperty("--t", clamp(-a.getBoundingClientRect().top / Math.max(1, a.offsetHeight - vh)));
      if (b) { const r = b.getBoundingClientRect(); b.style.setProperty("--b", clamp((vh - r.top) / (vh + r.height))); }
      if (c) c.style.setProperty("--f", clamp((vh * 0.95 - c.getBoundingClientRect().top) / (vh * 0.5)));
    };
    const ask = () => { frame ||= requestAnimationFrame(update); };
    ask();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, []);

  const play = () => { playFlute(); setSongs((n) => n + 1); };
  const family = [
    { name: brideName, photo: bridePhoto, line: brideParentsNames && `Daughter of ${brideParentsNames}` },
    { name: groomName, photo: groomPhoto, line: groomParentsNames && `Son of ${groomParentsNames}` },
  ];

  return (
    <div className="inv rk">
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Laila:wght@500;600;700&family=Yatra+One&display=swap" />
      <main className="inv-stage">
        {/* ── Moonrise over Vrindavan, seen through the arch ── */}
        <header className="rk-scene" ref={scene}>
          <div className="rk-pin">
            <div className="rk-night" aria-hidden><Stars /></div>
            <Cut n="cloud" className="rk-cloud" />
            <Cut n="cloud" className="rk-cloud two" />
            <Cut n="hills" className="rk-hills" />
            <Cut n="moon" className="rk-moon" />
            <Cut n="river" className="rk-river" />
            {[[10, 32, 21], [68, 37, 18], [60, 24, 14]].map(([x, y, w], i) => (
              <div key={i} className="rk-bloom" style={{ left: `${x}%`, bottom: `calc(${y} * var(--u))`, width: `calc(${w} * var(--u))` }}><Cut n="bud" /><Cut n="lotus" /></div>
            ))}
            <div className="rk-hang">
              <div className="rk-swing"><img src={src("couple")} alt="Radha and Krishna on a flower swing, looking at the moon over the Yamuna" draggable={false} /></div>
              <Cut n="tree" className="rk-tree" />
            </div>
            <Cut n="bank" className="rk-bank" />
            <Cut n="peacock" className="rk-bird" />
            <div className={`rk-names${Math.max(brideName.length, groomName.length) > 8 ? " long" : ""}`}>
              <h1 style={{ fontSize: `calc(${parseFloat(fitCouple(brideName, groomName, 13.5, 66, 0.6))} * var(--u))` }}>
                <span>{brideName}</span><small>weds</small><span>{groomName}</span>
              </h1>
              <p>{formatDay(weddingDate, { day: "numeric", month: "long", year: "numeric" })}</p>
            </div>
            <div className="rk-radhe" aria-hidden><p lang="hi">राधे राधे</p><p>The moon is up over Vrindavan. Come, be part of our story.</p></div>
            {songs > 0 && <div className="rk-notes" key={songs} aria-hidden>{Array.from({ length: 9 }, (_, i) => <Cut key={i} n="feather" style={{ left: `${10 + ((i * 41) % 78)}%`, animationDelay: `${i * 0.55}s`, "--r": `${(i % 2 ? 1 : -1) * (20 + i * 5)}deg` } as React.CSSProperties} />)}</div>}
            <div className="rk-arch" aria-hidden><Cut n="arch-top" /><Cut n="arch-base" /></div>
            <button type="button" className="rk-btn rk-flute" onClick={play}>
              <svg viewBox="0 0 44 16" aria-hidden><path d="M3 13L41 3" stroke="#3c1408" strokeWidth="7" strokeLinecap="round" /><path d="M3 13L41 3" stroke="#e6a93f" strokeWidth="4.500" strokeLinecap="round" />{[14, 20, 26, 32].map((x) => <circle key={x} cx={x} cy={13 - (x - 3) * 0.263} r="1.300" fill="#3c1408" />)}</svg>
              {songs ? "Play again" : "Play the flute"}
            </button>
          </div>
        </header>

        {/* ── The letter ── */}
        <section className="rk-letter">
          <Cut n="border-top" className="rk-edge" />
          <div className="rk-page" style={{ backgroundImage: `url(${src("border-mid")})` }}>
            <Reveal>
              <p className="rk-shri" lang="sa">॥ श्री राधाकृष्णाभ्यां नमः ॥</p>
              <p>With the blessings of Shri Radha Krishna and our elders, we invite you to the wedding of</p>
            </Reveal>
            {family.map((p, i) => (
              <Reveal key={i} className="rk-person">
                {p.photo && <div className="rk-photo"><img src={p.photo} alt={p.name} /></div>}
                <h2 style={{ fontSize: fitName(p.name, 12.5, 62, 0.6) }}>{p.name}</h2>
                {p.line && <p>{p.line}</p>}
                {i === 0 && <Cut n="lotus" className="rk-and" lazy />}
              </Reveal>
            ))}
          </div>
          <Cut n="border-end" className="rk-edge" lazy />
        </section>

        {/* ── A window for each function ── */}
        {!!events?.length && (
          <section className="rk-windows">
            <h2>Our celebrations</h2>
            {events.map((e, i) => {
              const [, sky, pieces] = VIEWS.find(([r]) => r.test(e.name)) ?? [null, ...PLAIN];
              return (
                <Reveal key={i} className="rk-window">
                  <div className="rk-view">
                    <div className={`rk-inside ${sky}`} aria-hidden>
                      {sky === "night" && <Stars />}
                      {pieces.map(([n, left, bottom, width], j) => <Cut key={j} n={n} lazy className={n === "cow" || n === "peacock" ? "rk-nod" : undefined} style={{ left: `${left}%`, bottom: `${bottom}%`, width: `${width}%` }} />)}
                    </div>
                    <Cut n="jharokha" className="rk-frame" lazy />
                  </div>
                  <div className="rk-plate">
                    <h3 style={{ fontSize: fitName(e.name, 9.5, 68, 0.6) }}>{e.name}</h3>
                    <p><b>{formatDay(e.date, { weekday: "long", day: "numeric", month: "long" })}{e.time && <>, <span>{e.time}</span></>}</b></p>
                    {e.venue && <p>{e.venue}</p>}
                    {e.dresscode && <p className="rk-wear">Wear: {e.dresscode}</p>}
                  </div>
                </Reveal>
              );
            })}
          </section>
        )}

        <Gallery invite={props} className="rk-gallery" title="Our story so far" />

        {/* ── Across the Yamuna to the venue ── */}
        <section className="rk-cross" ref={water}>
          <Reveal>
            <p>Come across to</p>
            <h2>{venue || venueCity || "The venue"}</h2>
            {venue && venueCity && <p>{venueCity}</p>}
            <a className="rk-btn" href={mapsLink(props)} target="_blank" rel="noopener noreferrer">Get directions</a>
          </Reveal>
          <div className="rk-water" aria-hidden>
            <Cut n="hills" lazy /><Cut n="river" lazy /><Cut n="boat" className="rk-boat" lazy /><Cut n="lotus" className="rk-l1" lazy /><Cut n="lotus" className="rk-l2" lazy />
          </div>
        </section>

        {/* ── The peacock dances ── */}
        <footer className="rk-end">
          <Stars />
          <div className="rk-fan" ref={fan} aria-hidden>
            {Array.from({ length: 13 }, (_, i) => <Cut key={`b${i}`} n="feather" lazy style={{ "--a": (i - 6) * 14.5, "--h": 1 } as React.CSSProperties} />)}
            {Array.from({ length: 10 }, (_, i) => <Cut key={`f${i}`} n="feather" lazy style={{ "--a": (i - 4.5) * 15.5, "--h": 0.72 } as React.CSSProperties} />)}
            <Cut n="mor" className="rk-mor" lazy />
          </div>
          <h2>{clock.over ? "Two souls, one song" : "Until we say yes"}</h2>
          {!clock.over && <div className="rk-clock">{clock.units.map((u) => <div key={u.label}><b>{u.text}</b><small>{u.label}</small></div>)}</div>}
          <RsvpButton invite={props} className="rk-btn" />
          <p className="rk-bye" lang="hi">राधे राधे</p>
          <Cut n="bank" className="rk-ground" lazy />
          <Cut n="cow" className="rk-cow rk-nod" lazy />
        </footer>
      </main>
    </div>
  );
}
