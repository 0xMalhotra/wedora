/* eslint-disable @next/next/no-img-element */
import "../shared/stage.css";
import { art } from "../shared/art";
import { fitName } from "../shared/helpers";
import { Fonts, Lanterns, type Lantern } from "../shared/Scenery";

const LANTERNS: Lantern[] = [
  [2, 2, 25, 0], [76, -6, 23, 2], [80, 21, 6, 4], [12, 24, 6, 1], [4, 33, 4.5, 3], [38, 62, 6, 5],
];

export default function HeritageHero({ brideName, groomName }: { brideName: string; groomName: string }) {
  return (
    <header className="her-hero">
      <Fonts />
      <img className="sky" src={art.sunset} alt="" />
      <Lanterns items={LANTERNS} />
      <img className="pair" src={art.coupleOnWall} alt="Radha and Krishna sitting together at sunset" />
      <h1 className="her-names" style={{ fontSize: fitName(`${groomName} ${brideName}`, 13, 82, 0.55) }}>
        <em lang="hi">॥ श्री राधे ॥</em>
        <span>{groomName}</span>
        <small>weds</small>
        <span>{brideName}</span>
      </h1>
    </header>
  );
}
