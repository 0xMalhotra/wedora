"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useRef, useState } from "react";
import type { TemplateProps, WeddingEvent } from "../types";
import { fitCouple, formatDay, initial, mapsLink, parseDay, weddingMoment } from "../shared/helpers";
import { Gallery, Reveal, RsvpButton, useCountdown } from "../shared/Interactive";
import { Chakri, Crown, Lotus, Pandal, Peacock, Tassels, Truck, layer, tile } from "./Art";
import { honk } from "./horn";
import "../shared/stage.css";
import "./highway.css";

function hourOf(time?: string) {
  const m = /(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?/i.exec(time ?? "");
  if (!m) return 12;
  let h = +m[1] % 24;
  if (/pm/i.test(m[3] ?? "") && h < 12) h += 12;
  if (/am/i.test(m[3] ?? "") && h === 12) h = 0;
  return h + (+(m[2] ?? 0)) / 60;
}

/** The sky over each stop is the real sky at that function's time. */
function skyAt(time?: string) {
  const h = hourOf(time);
  if (h >= 5 && h < 10) return "dawn";
  if (h >= 10 && h < 16) return "day";
  if (h >= 16 && h < 19) return "dusk";
  return "night";
}

export default function ShaadiHighway(props: TemplateProps) {
  const { venue, venueCity, weddingDate, events, brideParentsNames, groomParentsNames, bridePhoto, groomPhoto } = props;
  const brideName = props.brideName || "Bride";
  const groomName = props.groomName || "Groom";
  const [honks, setHonks] = useState(0);
  const [now] = useState(() => Date.now());
  const drive = useRef<HTMLElement>(null);
  const clock = useCountdown(weddingMoment(props));

  const stops = useMemo(() => {
    const key = (e: WeddingEvent) => (parseDay(e.date)?.getTime() ?? 0) + hourOf(e.time) * 3_600_000;
    return [...(events ?? [])].sort((a, b) => key(a) - key(b));
  }, [events]);

  // Scrolling is driving. --p counts stops: 0 is the first board, 1 the second.
  useEffect(() => {
    const el = drive.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const room = el.offsetHeight - window.innerHeight;
      const t = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / Math.max(1, room)));
      const raw = t * (stops.length - 0.2) - 0.5;
      // Slow down near each stop, so the board can be read
      const near = Math.round(raw), d = raw - near;
      const p = near + Math.sign(d) * Math.pow(Math.abs(d) * 2, 2.2) / 2;
      el.style.setProperty("--p", p.toFixed(4));
      el.querySelectorAll<HTMLElement>("[data-sky]").forEach((sky, i) => {
        sky.style.opacity = i === 0 ? "1" : String(Math.min(1, Math.max(0, (p - i + 0.75) * 2)));
      });
      const here = stops[Math.min(stops.length - 1, Math.max(0, Math.round(p)))];
      el.dataset.light = skyAt(here?.time);
    };
    const ask = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, [stops]);

  const press = () => { honk(); setHonks((n) => n + 1); };
  const day = parseDay(weddingDate);
  const plate = day ? [day.getDate(), day.getMonth() + 1, day.getFullYear()].map((n) => String(n).padStart(2, "0")) : [];
  const family = [
    { name: groomName, photo: groomPhoto, line: groomParentsNames && `Son of ${groomParentsNames}` },
    { name: brideName, photo: bridePhoto, line: brideParentsNames && `Daughter of ${brideParentsNames}` },
  ];

  return (
    <div className="inv hw">
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Rozha+One&display=swap" />
      <main className="inv-stage">
        {/* ── The back of the truck ── */}
        <header className="hw-back" key={honks} data-honk={honks > 0 || undefined}>
          <div className="hw-body">
            <Crown />
            <Tassels />
            <div className="hw-gate">
              <svg className="hw-birds" viewBox="0 0 390 130" aria-hidden>
                <Peacock x={62} y={56} s={0.98} flip /><Peacock x={328} y={56} s={0.98} />
                <text x="195" y="54" textAnchor="middle" className="hw-shubh">शुभ</text>
                <text x="195" y="100" textAnchor="middle" className="hw-shubh">विवाह</text>
              </svg>
              <h1 style={{ fontSize: fitCouple(groomName, brideName, 17, 80, 0.56) }}>
                <span>{groomName}</span>
                <small>weds</small>
                <span>{brideName}</span>
              </h1>
              <div className="hw-hornrow">
                <b>HORN</b>
                <button type="button" onClick={press} aria-label="Press the horn">OK</button>
                <b>PLEASE</b>
              </div>
            </div>
          </div>
          <div className="hw-bumper">
            <i className="hw-lamp" /><i className="hw-lamp amber" />
            <p className="hw-plate"><small>{venueCity ? venueCity.split(",")[0] : "Shaadi"}</small>{plate.join(" ")}</p>
            <i className="hw-lamp amber" /><i className="hw-lamp" />
          </div>
          <div className="hw-under"><span /><span /></div>
          {honks > 0 && <div className="hw-petals" aria-hidden>{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ "--a": `${(i * 137.5) % 360}deg`, "--d": `${42 + (i * 31) % 55}cqw`, "--s": i % 3 } as React.CSSProperties} />)}</div>}
        </header>

        {/* ── The drive ── */}
        {stops.length > 0 && (
          <section className="hw-drive" ref={drive} style={{ height: `${stops.length * 125 + 60}svh` }} aria-label="The functions">
            <div className="hw-scene">
              {stops.map((e, i) => (
                <div key={i} data-sky className={`hw-sky ${skyAt(e.time)}`} aria-hidden><i /></div>
              ))}
              <div className="hw-hills" style={{ backgroundImage: tile(layer.hills) }} aria-hidden />
              <div className="hw-fields" style={{ backgroundImage: tile(layer.fields) }} aria-hidden />
              <div className="hw-road" aria-hidden />
              {stops.map((e, i) => {
                const left = day && parseDay(e.date) ? Math.ceil((parseDay(e.date)!.getTime() - now) / 86_400_000) : null;
                return (
                  <article key={i} className="hw-stop" style={{ "--i": i } as React.CSSProperties}>
                    <div className="hw-board">
                      <h2>{e.name}</h2>
                      <p><b>{formatDay(e.date, { weekday: "short", day: "numeric", month: "long" })}</b></p>
                      {e.time && <p><b>{e.time}</b></p>}
                      {e.venue && <p>{e.venue}</p>}
                      {e.dresscode && <p className="hw-wear">Wear: {e.dresscode}</p>}
                    </div>
                    <div className="hw-stone" aria-hidden>
                      <span suppressHydrationWarning>{left !== null && left > 0 ? left : i + 1}</span>
                      <small suppressHydrationWarning>{left !== null && left > 0 ? (left === 1 ? "day" : "days") : "stop"}</small>
                    </div>
                  </article>
                );
              })}
              <Truck initials={`${initial(groomName)}&${initial(brideName)}`} />
            </div>
          </section>
        )}

        {/* ── Arrival ── */}
        <section className="hw-arrive">
          <svg viewBox="0 0 390 150" aria-hidden className="hw-lights">
            {[0, 1, 2].map((r) => (
              <g key={r}>
                <path d={`M0 ${12 + r * 25}Q97 ${66 + r * 31} 195 ${12 + r * 25}Q293 ${66 + r * 31} 390 ${12 + r * 25}`} fill="none" stroke="#1D1033" strokeWidth="1.5" />
                {Array.from({ length: 14 }, (_, i) => {
                  const t = (i + 0.5) / 14, s = t < 0.5 ? t * 2 : (1 - t) * 2;
                  return <circle key={i} cx={t * 390} cy={12 + r * 25 + Math.sin(s * Math.PI) * (27 + r * 3)} r="4.4" className="hw-bulb" style={{ animationDelay: `${((i + r) % 4) * 0.25}s` }} />;
                })}
              </g>
            ))}
          </svg>
          <Reveal>
            <p className="hw-say">You have arrived</p>
            <h2 className="hw-paint">{venue || venueCity}</h2>
            {venue && venueCity && <p>{venueCity}</p>}
            <a className="hw-btn" href={mapsLink(props)} target="_blank" rel="noopener noreferrer">Get directions</a>
          </Reveal>
          <Pandal />
        </section>

        {/* ── The families, in painted roundels ── */}
        <section className="hw-family">
          <Reveal>
            <p className="hw-say">Together with our families, we invite you to ride along</p>
            {family.map((f, i) => (
              <div key={i} className="hw-person">
                <div className="hw-round">
                  <svg viewBox="0 0 200 200" aria-hidden><Chakri x={100} y={100} r={98} colors={i ? ["#F0508A", "#FFC21A", "#0B8E98", "#0B8E98"] : undefined} /></svg>
                  {f.photo ? <img src={f.photo} alt={f.name} /> : <span aria-hidden>{initial(f.name)}</span>}
                </div>
                <h2 className="hw-paint">{f.name}</h2>
                {f.line && <p>{f.line}</p>}
              </div>
            ))}
          </Reveal>
        </section>

        <Gallery invite={props} className="hw-gallery" title="On the road so far" />

        {/* ── Odometer and goodbye ── */}
        <footer className="hw-end">
          <h2 className="hw-paint">{clock.over ? "The party has started" : "Almost there"}</h2>
          {!clock.over && (
            <div className="hw-odo">
              {clock.units.map((u) => (
                <div key={u.label}><b>{u.text.split("").map((c, i) => <i key={i}>{c}</i>)}</b><small>{u.label}</small></div>
              ))}
            </div>
          )}
          <RsvpButton invite={props} className="hw-btn" />
          <svg viewBox="0 0 390 90" aria-hidden className="hw-lotuses"><Lotus x={195} y={82} r={62} /><Lotus x={78} y={84} r={42} a={C2.yellow} b={C2.red} /><Lotus x={312} y={84} r={42} a={C2.yellow} b={C2.red} /></svg>
          <p className="hw-phir">फिर मिलेंगे</p>
          <p className="hw-date">{formatDay(weddingDate, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
          <div className="hw-chevron" aria-hidden />
        </footer>
      </main>
    </div>
  );
}

const C2 = { yellow: "#FFC21A", red: "#C4162F" };
