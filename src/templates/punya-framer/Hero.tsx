/* eslint-disable @next/next/no-img-element */
import "../shared/stage.css";
import { art } from "../shared/art";
import { fitName } from "../shared/helpers";
import { Fonts, Lanterns, type Lantern } from "../shared/Scenery";

const LANTERNS: Lantern[] = [
  [8, -9, 26, 0], [72, -10, 29, 2], [9, 12, 11, 4], [-22, 14, 46, 1],
  [80, 7, 52, 3], [5, 37, 20, 5], [75, 37, 16, 2.5], [74, 46, 8, 4.5],
];

export default function LuminaHero({ brideName, groomName }: { brideName: string; groomName: string }) {
  const size = fitName(`${groomName} ${brideName}`, 16);
  return (
    <header className="lum-hero">
      <Fonts />
      <img className="lum-sky" src={art.blueSky} alt="" />
      <Lanterns items={LANTERNS} />
      <img className="lum-palace" src={art.palacePool} alt="A couple on a palace balcony above a pool" />
      <h1 className="lum-names" style={{ fontSize: size }}>
        <span>{groomName}</span>
        <small>&amp;</small>
        <span>{brideName}</span>
      </h1>
    </header>
  );
}
