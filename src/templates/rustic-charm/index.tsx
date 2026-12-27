"use client";

import Atelier from "../atelier";
import { atelierThemes } from "../atelier/themes";
import type { TemplateProps } from "../types";

export default function RusticCharm(props: TemplateProps) {
  return <Atelier theme={atelierThemes["rustic-charm"]} invite={props} />;
}
