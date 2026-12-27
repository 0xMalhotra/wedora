"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import type { TemplateProps } from "../types";
import { fitCouple, fitName, formatDay, mapsLink, weddingMoment } from "../shared/helpers";
import { Gallery, Reveal, RsvpButton, useCountdown } from "../shared/Interactive";
import { Diya, FunctionArt, Ghat, LeafLamp, Mandap, Temple, Toran } from "./Art";
import { ringBell } from "./bell";
import "../shared/stage.css";
import "./phere.css";

/* The seven steps as the Ashvalayana Grihya Sutra gives them, each with its meaning. */
const VOWS = [
  ["इष एकपदी", "For nourishment", "May our home always have enough, and enough to share."],
  ["ऊर्जे द्विपदी", "For strength", "May we be strong for each other in body and in mind."],
  ["रायस्पोषाय त्रिपदी", "For prosperity", "May we earn honestly and be generous with it."],
  ["मायोभव्याय चतुष्पदी", "For happiness", "May joy live with us, and with both our families."],
  ["प्रजाभ्यः पञ्चपदी", "For family", "May we care for those before us and those still to come."],
  ["ऋतुभ्यः षट्पदी", "For every season", "May we stay side by side through all that changes."],
  ["सखा सप्तपदी", "For friendship", "With this seventh step, be my friend for life."],
];

const DRIFT = [[14, 8], [68, 4], [40, 22], [82, 30], [8, 40], [56, 46]];

export default function SaatPhere(props: TemplateProps) {
  const { venue, venueCity, weddingDate, events, brideParentsNames, groomParentsNames, bridePhoto, groomPhoto } = props;
  const brideName = props.brideName || "Bride";
  const groomName = props.groomName || "Groom";
  const [open, setOpen] = useState(false);
  const [rings, setRings] = useState(0);
  const [step, setStep] = useState(0);
  const [lamps, setLamps] = useState<{ id: number; x: number }[]>([]);
  const walk = useRef<HTMLElement>(null);
  const clock = useCountdown(weddingMoment(props));

  // Scrolling walks the couple round the fire. --t counts pheras, 0 to 7.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      // Guests who scroll past without ringing still see the doors open
      if (window.scrollY > window.innerHeight * 0.12) setOpen(true);
      const el = walk.current;
      if (!el) return;
      const room = Math.max(1, el.offsetHeight - window.innerHeight);
      const t = Math.min(7, Math.max(0, (-el.getBoundingClientRect().top / room) * 7.5));
      el.style.setProperty("--t", t.toFixed(4));
      setStep(Math.min(6, Math.floor(t)));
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

  const pull = () => { ringBell(); setRings((n) => n + 1); setOpen(true); };
  const float = () => setLamps((all) => [...all.slice(-11), { id: (all.at(-1)?.id ?? 0) + 1, x: 8 + ((all.at(-1)?.id ?? 0) * 37 + 30) % 74 }]);
  const family = [
    { name: brideName, photo: bridePhoto, line: brideParentsNames && `Daughter of ${brideParentsNames}` },
    { name: groomName, photo: groomPhoto, line: groomParentsNames && `Son of ${groomParentsNames}` },
  ];

  return (
    <div className="inv sp">
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Arima:wght@500;600;700&family=Tiro+Devanagari+Sanskrit&display=swap" />
      <main className="inv-stage">
        {/* ── The temple ── */}
        <header className="sp-dawn">
          <p className="sp-om" lang="sa">॥ श्री गणेशाय नमः ॥</p>
          <div className="sp-shrine" key={rings} data-ring={rings > 0 || undefined}>
            <Temple open={open} />
            <button type="button" onClick={pull} aria-label="Ring the temple bell"><span data-open={open || undefined}>Ring the bell</span></button>
          </div>
          <div className="sp-steps">
            <h1 style={{ fontSize: fitCouple(brideName, groomName, 14, 84, 0.58) }}>
              <span>{brideName}</span><small lang="sa">संग</small><span>{groomName}</span>
            </h1>
            <p className="sp-when">{formatDay(weddingDate, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
          </div>
        </header>

        {/* ── The invitation ── */}
        <section className="sp-ask">
          <Toran className="sp-toran" />
          <Reveal>
            <p className="sp-shlok" lang="sa">वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।<br />निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥</p>
            <p className="sp-lead">With the blessings of Lord Ganesha and our elders, we invite you to the wedding of</p>
          </Reveal>
          {family.map((p, i) => (
            <Reveal key={i} className="sp-person">
              {p.photo && <div className="sp-frame"><img src={p.photo} alt={p.name} /></div>}
              <h2 style={{ fontSize: fitName(p.name, 14, 80, 0.58) }}>{p.name}</h2>
              {p.line && <p>{p.line}</p>}
              {i === 0 && <p className="sp-and" lang="sa">संग</p>}
            </Reveal>
          ))}
        </section>

        {/* ── Seven rounds of the fire ── */}
        <section className="sp-walk" ref={walk} aria-label="The seven pheras">
          <div className="sp-scene">
            <div className="sp-top">
              <h2>Saat Phere</h2>
              <svg viewBox="0 0 294 44" aria-hidden>{VOWS.map((_, i) => <Diya key={i} x={21 + i * 42} y={32} s={0.86} lit={i <= step} />)}</svg>
            </div>
            <Mandap />
            <div className="sp-vows">
              {VOWS.map(([sanskrit, title, wish], i) => (
                <div key={i} data-now={i === step || undefined}>
                  <p lang="sa">{sanskrit}</p>
                  <h3>{title}</h3>
                  <p>{wish}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── The functions ── */}
        {!!events?.length && (
          <section className="sp-rites">
            <Toran className="sp-toran" />
            <h2>The celebrations</h2>
            {events.map((e, i) => (
              <Reveal key={i} className="sp-rite">
                <div className="sp-niche"><FunctionArt name={e.name} /></div>
                <div>
                  <h3 style={{ fontSize: fitName(e.name, 8.6, 44, 0.56) }}>{e.name}</h3>
                  <p><b>{formatDay(e.date, { weekday: "short", day: "numeric", month: "long" })}</b></p>
                  {e.time && <p><b>{e.time}</b></p>}
                  {e.venue && <p>{e.venue}</p>}
                  {e.dresscode && <p className="sp-wear">Wear: {e.dresscode}</p>}
                </div>
              </Reveal>
            ))}
          </section>
        )}

        {(venue || venueCity) && (
          <section className="sp-place">
            <Reveal>
              <div className="sp-kalash"><FunctionArt name="" /></div>
              <p>Come and bless them at</p>
              <h2>{venue || venueCity}</h2>
              {venue && venueCity && <p>{venueCity}</p>}
              <a className="sp-btn" href={mapsLink(props)} target="_blank" rel="noopener noreferrer">Get directions</a>
            </Reveal>
          </section>
        )}

        <Gallery invite={props} className="sp-gallery" title="Our moments" />

        {/* ── The river ── */}
        <footer className="sp-river">
          <Ghat />
          <div className="sp-water">
            {DRIFT.map(([x, y], i) => <i key={i} className="sp-boat" style={{ left: `${x}%`, top: `${y}%`, "--z": 0.6 + y / 90, animationDelay: `${-i * 0.9}s` } as React.CSSProperties}><LeafLamp /></i>)}
            {lamps.map((l) => <i key={l.id} className="sp-boat sp-sent" style={{ left: `${l.x}%` }}><LeafLamp /></i>)}
          </div>
          <div className="sp-bank">
            <h2>{clock.over ? "They are one" : "Until the pheras"}</h2>
            {!clock.over && <div className="sp-clock">{clock.units.map((u) => <div key={u.label}><b>{u.text}</b><small>{u.label}</small></div>)}</div>}
            <button type="button" className="sp-btn sp-float" onClick={float}>{lamps.length ? "Float another diya" : "Float a diya for them"}</button>
            <RsvpButton invite={props} className="sp-btn" />
            <p className="sp-shubh" lang="hi">शुभ विवाह</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
