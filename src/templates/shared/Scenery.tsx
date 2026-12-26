/* eslint-disable @next/next/no-img-element */
import { art } from "./art";

export function Fonts() {
  return (
    <link
      rel="stylesheet"
      precedence="default"
      href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Cormorant+Infant:ital,wght@0,500;0,700;1,500&family=Cormorant+Unicase:wght@500;600&family=Tiro+Devanagari+Hindi&display=swap"
    />
  );
}

/** [left, top (% of hero), width in cqw, delay in s] */
export type Lantern = [number, number, number, number];

export function Lanterns({ items }: { items: Lantern[] }) {
  return items.map(([left, top, width, delay], i) => (
    <img
      key={i}
      src={art.lantern}
      alt=""
      className="inv-lantern"
      style={{ left: `${left}%`, top: `${top}%`, width: `${width}cqw`, zIndex: width > 20 ? 4 : 1, animationDelay: `-${delay}s` }}
    />
  ));
}

export function TornEdge() {
  return (
    <div className="inv-torn" aria-hidden>
      <img src={art.tornStrip} alt="" />
    </div>
  );
}
