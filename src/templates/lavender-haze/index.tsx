"use client";

import Atelier from "../atelier";
import { atelierThemes } from "../atelier/themes";
import type { TemplateProps } from "../types";

export default function LavenderHaze(props: TemplateProps) {
  return <Atelier theme={atelierThemes["lavender-haze"]} invite={props} />;
}
