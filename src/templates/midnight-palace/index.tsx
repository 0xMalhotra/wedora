"use client";

import Atelier from "../atelier";
import { atelierThemes } from "../atelier/themes";
import type { TemplateProps } from "../types";

export default function MidnightPalace(props: TemplateProps) {
  return <Atelier theme={atelierThemes["midnight-palace"]} invite={props} />;
}
