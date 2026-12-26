"use client";
/* eslint-disable @next/next/no-img-element */

import type { TemplateProps, WeddingEvent } from "../types";
import { art } from "../shared/art";
import { fitName, formatDay, mapsLink, weddingMoment } from "../shared/helpers";
import { Reveal, RsvpButton, useCountdown } from "../shared/Interactive";
import { TornEdge } from "../shared/Scenery";
import HeritageHero from "./Hero";

// These paintings have the event's name lettered into them.
function cardArt(name: string) {
  const n = name.trim();
  if (/^haldi$/i.test(n)) return art.haldi;
  if (/^meh[ea]?ndi$/i.test(n)) return art.mehendi;
  if (/^sangeet$/i.test(n)) return art.sangeet;
  if (/^wedding$/i.test(n)) return art.wedding;
  return null;
}

function EventCard({ event }: { event: WeddingEvent }) {
  const painting = cardArt(event.name);
  return (
    <article className={painting ? "her-card" : "her-card plain"}>
      {painting && <img src={painting} alt={event.name} loading="lazy" />}
      <div>
        {!painting && <h3>{event.name}</h3>}
        {formatDay(event.date, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}
        <small>{[event.time, event.venue].filter(Boolean).join(" · ")}</small>
        {event.dresscode && <small>Attire: {event.dresscode}</small>}
      </div>
    </article>
  );
}

export default function HeritageTemplate(props: TemplateProps) {
  const { venue, venueCity, weddingDate, events, brideParentsNames, groomParentsNames, bridePhoto, groomPhoto } = props;
  const brideName = props.brideName || "Bride";
  const groomName = props.groomName || "Groom";
  const place = venue || venueCity || "";
  const clock = useCountdown(weddingMoment(props));

  return (
    <div className="inv her">
      <main className="inv-stage">
        <HeritageHero brideName={brideName} groomName={groomName} />

        <TornEdge />
        <section className="her-touch" style={{ backgroundImage: `url(${art.creamDamask})` }}>
          <div className="her-hands" aria-hidden>
            <img src={art.groomHand} alt="" style={{ left: 0, top: 0, width: "56cqw" }} />
            <img src={art.brideHand} alt="" style={{ right: 0, top: "28cqw", width: "56cqw" }} />
          </div>
          <Reveal>
            <p>Before the vows,<br />before the celebrations,<br />there was a moment<br />when two hearts chose each other.</p>
          </Reveal>
        </section>

        <TornEdge />
        <section className="her-main">
          <div className="her-arch" style={{ backgroundImage: `url(${art.temple})` }}>
            <img src={art.arch} alt="" loading="lazy" />
            <Reveal>
              <p>With the blessings of God and our beloved parents, we cordially invite you to the wedding of</p>
              <h2 style={{ fontSize: fitName(groomName, 9.5, 60, 0.74) }}>{groomName}</h2>
              {groomParentsNames && <p>S/o {groomParentsNames}</p>}
              <p style={{ fontSize: "6cqw", margin: "3cqw 0 -2cqw" }}>&amp;</p>
              <h2 style={{ fontSize: fitName(brideName, 9.5, 60, 0.74) }}>{brideName}</h2>
              {brideParentsNames && <p>D/o {brideParentsNames}</p>}
              <p style={{ marginTop: "6cqw", fontWeight: 600 }}>{formatDay(weddingDate, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
            </Reveal>
          </div>

          {events?.length > 0 && (
            <>
              <h2 className="her-title" style={{ paddingTop: "12cqw" }}>The celebrations</h2>
              <div className="her-events" tabIndex={0} aria-label="Wedding events">
                {events.map((event, i) => <EventCard key={i} event={event} />)}
              </div>
            </>
          )}

          {(groomPhoto || bridePhoto) && (
            <div className="her-photos">
              {groomPhoto && <figure><img src={groomPhoto} alt={groomName} /><figcaption>{groomName}</figcaption></figure>}
              {bridePhoto && <figure><img src={bridePhoto} alt={brideName} /><figcaption>{brideName}</figcaption></figure>}
            </div>
          )}
        </section>

        <TornEdge />
        <section className="her-venue" style={{ backgroundImage: `url(${art.creamDamask})` }}>
          <Reveal>
            <h2 className="her-title">Venue</h2>
            <div className="her-plaque">
              <img src={art.plaque} alt="" loading="lazy" />
              <div style={{ fontSize: fitName(place, 7, 70, 0.7) }}>
                {place}
                {venue && venueCity && <small>{venueCity}</small>}
              </div>
            </div>
            <a className="her-btn" href={mapsLink(props)} target="_blank" rel="noopener noreferrer">See the route</a>
          </Reveal>
          <h2 className="her-title" style={{ marginTop: "18cqw" }}>{clock.over ? "The celebration is here" : "Until we meet"}</h2>
          {!clock.over && (
            <div className="her-clock">
              {clock.units.map((u) => <div key={u.label}>{u.text}<span>{u.label}</span></div>)}
            </div>
          )}
          <RsvpButton invite={props} className="her-btn" />
        </section>
      </main>
    </div>
  );
}
