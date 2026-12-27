"use client";
/* eslint-disable @next/next/no-img-element */

import DynamicParticles from "@/components/shared/animations/DynamicParticles";
import type { TemplateProps } from "../types";
import { formatDay, initial, mapsLink, weddingMoment } from "../shared/helpers";
import { Gallery, Reveal, RsvpButton, useCountdown } from "../shared/Interactive";
import Opening, { themeVars } from "./Opening";
import type { AtelierTheme } from "./themes";

/** A strip of the opening artwork between two sections. */
function Band({ at }: { at: number }) {
  return <div className="at-band" aria-hidden style={{ backgroundPositionY: `calc(${-at} * var(--size) + 21cqw)` }} />;
}

export default function Atelier({ theme, invite }: { theme: AtelierTheme; invite: TemplateProps }) {
  const { venue, venueCity, weddingDate, events, brideParentsNames, groomParentsNames, bridePhoto, groomPhoto } = invite;
  const brideName = invite.brideName || "Bride";
  const groomName = invite.groomName || "Groom";
  const clock = useCountdown(weddingMoment(invite));
  const people = [
    { name: groomName, photo: groomPhoto, line: groomParentsNames && `Son of ${groomParentsNames}` },
    { name: brideName, photo: bridePhoto, line: brideParentsNames && `Daughter of ${brideParentsNames}` },
  ];
  const hasPhotos = Boolean(bridePhoto || groomPhoto);

  return (
    <div className={`inv at at-${theme.events}`} style={themeVars(theme)}>
      <DynamicParticles look={theme.particles} />
      <main className="inv-stage">
        <Opening theme={theme} brideName={brideName} groomName={groomName} weddingDate={weddingDate} venueCity={venueCity} />

        <section className="at-invite">
          <Reveal>
            <p className="at-lead">{theme.invitation}</p>
            <div className="at-people">
              {people.map((p) => (
                <div key={p.name + p.line}>
                  {hasPhotos && (p.photo ? <img src={p.photo} alt={p.name} /> : <div className="at-initial" aria-hidden>{initial(p.name)}</div>)}
                  <h2>{p.name}</h2>
                  {p.line && <p>{p.line}</p>}
                </div>
              ))}
            </div>
            <p className="at-when">{formatDay(weddingDate, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
          </Reveal>
        </section>

        <section className="at-count">
          <h2>{clock.over ? "The celebration is here" : "Until we begin"}</h2>
          {!clock.over && (
            <div className="at-clock">
              {clock.units.map((u) => (
                <div key={u.label}>{u.text}<span>{u.label}</span></div>
              ))}
            </div>
          )}
        </section>

        <Band at={theme.art.bands[0]} />

        {events?.length > 0 && (
          <section className="at-events">
            <h2>The celebrations</h2>
            {events.map((event, i) => (
              <Reveal key={i} className="at-event">
                <h3>{event.name}</h3>
                <p className="at-day">{formatDay(event.date, { weekday: "short", day: "numeric", month: "long" })}{event.time && <b>{event.time}</b>}</p>
                {event.venue && <p>{event.venue}</p>}
                {event.dresscode && <p className="at-dress">Wear: {event.dresscode}</p>}
              </Reveal>
            ))}
          </section>
        )}

        <section className="at-venue">
          <Reveal>
            <h2>{venue || venueCity}</h2>
            {venue && venueCity && <p>{venueCity}</p>}
            <a className="at-btn" href={mapsLink(invite)} target="_blank" rel="noopener noreferrer">Open the map</a>
          </Reveal>
        </section>

        <Gallery invite={invite} className="at-gallery" title="Our moments" />

        <footer className="at-close">
          {theme.art.bands[1] !== undefined && <Band at={theme.art.bands[1]} />}
          <p className="at-lead">{theme.closing}</p>
          <RsvpButton invite={invite} className="at-btn" />
          <p className="at-sign">{groomName} &amp; {brideName}</p>
        </footer>
      </main>
    </div>
  );
}
