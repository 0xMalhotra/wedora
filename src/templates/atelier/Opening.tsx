import "../shared/stage.css";
import "./atelier.css";
import { fitCouple, formatDay } from "../shared/helpers";
import type { AtelierTheme } from "./themes";

export const artUrl = (slug: string) => `/templates/${slug}/art.webp`;

export function themeVars(theme: AtelierTheme) {
  const { colors: c, fonts: f, art } = theme;
  return {
    "--edge": c.edge, "--page": c.page, "--alt": c.alt, "--ink": c.ink, "--soft": c.soft, "--accent": c.accent,
    "--panel-ink": c.panelInk, "--panel-soft": c.panelSoft, "--btn": c.button, "--btn-ink": c.buttonInk,
    "--display": `${f.display}, 'Tiro Devanagari Hindi', serif`,
    "--body": `${f.body}, 'Tiro Devanagari Hindi', sans-serif`,
    "--names": `${f.names ?? f.display}, 'Tiro Devanagari Hindi', serif`,
    "--art": `url(${artUrl(theme.slug)})`,
    "--size": `${art.size}cqw`,
    "--left": `${-art.left}cqw`,
    "--drop": `${art.drop ?? 0}cqw`,
    "--min": art.drop ? "190cqw" : "150cqw",
  } as React.CSSProperties;
}

/** The artwork, with the couple's names printed in its own blank panel. */
export default function Opening({ theme, brideName, groomName, weddingDate, venueCity }: { theme: AtelierTheme; brideName: string; groomName: string; weddingDate: string; venueCity?: string }) {
  const { size, panel } = theme.art;
  const width = panel.w * size;
  const roomy = panel.h * size > 50;
  return (
    <header className="at-open">
      <link rel="stylesheet" precedence="default" href={theme.fonts.url} />
      <div className="at-art">
        {theme.art.seal && <div className="at-seal" aria-hidden />}
        <div className="at-panel" style={{ left: `${panel.x * 100}%`, top: `${panel.y * 100}%`, width: `${panel.w * 100}%`, height: `${panel.h * 100}%` }}>
          <p className="at-label">{theme.opening}</p>
          <h1 style={{ fontSize: fitCouple(groomName, brideName, theme.names.max, width * 0.98, theme.names.glyph) }}>
            <span>{groomName}</span>
            <small>&amp;</small>
            <span>{brideName}</span>
          </h1>
          <p className="at-date">
            {formatDay(weddingDate)}
            {roomy && venueCity && <span>{venueCity}</span>}
          </p>
        </div>
      </div>
      <svg className="at-cue" viewBox="0 0 24 12" aria-hidden><path d="M2 2l10 8 10-8" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
    </header>
  );
}
