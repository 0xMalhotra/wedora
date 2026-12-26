"use client";
/* eslint-disable @next/next/no-img-element */

import type { TemplateProps } from "../types";
import { art } from "../shared/art";
import { fitName, formatDay, initial, mapsLink, weddingMoment } from "../shared/helpers";
import { Reveal, RsvpButton, useCountdown } from "../shared/Interactive";
import { TornEdge } from "../shared/Scenery";
import LuminaHero from "./Hero";

export default function LuminaTemplate(props: TemplateProps) {
  const { venue, venueCity, weddingDate, events, brideParentsNames, groomParentsNames, bridePhoto, groomPhoto } = props;
  const brideName = props.brideName || "Bride";
  const groomName = props.groomName || "Groom";
  const parents = [groomParentsNames, brideParentsNames].filter(Boolean);
  const place = venue || venueCity || "";
  const clock = useCountdown(weddingMoment(props));

  return (
    <div className="inv lum">
      <main className="inv-stage">
        <LuminaHero brideName={brideName} groomName={groomName} />

        <div className="lum-water" style={{ backgroundImage: `url(${art.water})` }}>
          <section className="lum-invite">
            <Reveal>
              <div className="lum-mono" aria-hidden>{initial(groomName)}{initial(brideName)}</div>
              <p>With the heavens witnessing<br />and our hearts united,</p>
              {parents.length > 0 && (
                <p>
                  we,
                  {parents.map((p, i) => (
                    <span key={i} className="lum-strong" style={{ display: "block" }}>
                      {i > 0 && <span style={{ display: "block", color: "#5d2f2a", fontWeight: 400 }}>and</span>}
                      {p}
                    </span>
                  ))}
                </p>
              )}
              <p>request the honour of your presence<br />as we celebrate the wedding of</p>
              <h2 className="lum-couple" style={{ fontSize: fitName(`${groomName} ${brideName}`, 9) }}>
                {groomName} &amp; {brideName}
              </h2>
              <p className="lum-strong">{formatDay(weddingDate, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
            </Reveal>
          </section>

          {events?.map((event, i) => (
            <Reveal key={i} className="lum-event">
              <img src={art.flowerFrame} alt="" loading="lazy" />
              <div>
                <h3 style={{ fontSize: fitName(event.name, 11, 54, 0.5) }}>{event.name}</h3>
                <b>{formatDay(event.date, { day: "numeric", month: "long" })}</b>
                {event.time && <b>{event.time}</b>}
                {event.venue && <span>{event.venue}</span>}
                {event.dresscode && <i>Attire: {event.dresscode}</i>}
                <a href={mapsLink(props)} target="_blank" rel="noopener noreferrer">See the route</a>
              </div>
            </Reveal>
          ))}

          <section className="lum-place">
            <Reveal>
              <h2 style={{ fontSize: fitName(place, 11, 86) }}>{place}</h2>
              {venue && venueCity && <p>{venueCity}</p>}
              <a className="lum-btn" href={mapsLink(props)} target="_blank" rel="noopener noreferrer">Find the venue</a>
            </Reveal>
            <img src={art.lakePalace} alt="Palace beside a lake" loading="lazy" />
          </section>
        </div>

        <TornEdge />
        <section className="lum-travel" style={{ backgroundImage: `url(${art.redDamask})` }}>
          <Reveal>
            <h2>However you travel</h2>
            <p>by air, by rail or by road,<br />come with your blessings</p>
            <img src={art.plane} alt="" loading="lazy" style={{ width: "74cqw" }} />
            <img src={art.train} alt="" loading="lazy" style={{ width: "92cqw" }} />
            <img src={art.car} alt="" loading="lazy" style={{ width: "70cqw", height: "44cqw", objectFit: "cover", objectPosition: "50% 38%" }} />
          </Reveal>
        </section>

        <TornEdge />
        <section className="lum-pair">
          <Reveal>
            <h2>Meet the<br />Bride &amp; Groom</h2>
            <div className="lum-frames">
              {[[groomPhoto, groomName], [bridePhoto, brideName]].map(([photo, name], i) => (
                <div className="lum-frame" key={i}>
                  {photo ? <img className="lum-photo" src={photo} alt={name} /> : <div className="lum-photo" aria-hidden>{initial(name)}</div>}
                  <img src={art.goldFrame} alt="" loading="lazy" />
                </div>
              ))}
            </div>
            <div className="lum-names2"><span>{groomName}</span><span>{brideName}</span></div>
            <p>Two souls, two journeys,<br />one beautiful destiny.<br />We can&apos;t wait to celebrate with you.</p>
          </Reveal>
        </section>

        <TornEdge />
        <section className="lum-count">
          <h2>{clock.over ? "The celebration is here" : <>The countdown<br />begins</>}</h2>
          {!clock.over && (
            <div className="lum-clock">
              {clock.units.map((u) => <div key={u.label}>{u.text}<span>{u.label}</span></div>)}
            </div>
          )}
          <RsvpButton invite={props} className="lum-btn" />
          <img src={art.nightPalace} alt="" loading="lazy" />
        </section>
      </main>
    </div>
  );
}
