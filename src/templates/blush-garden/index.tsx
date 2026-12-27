"use client";

import Atelier from "../atelier";
import { atelierThemes } from "../atelier/themes";
import type { TemplateProps } from "../types";

export default function BlushGarden(props: TemplateProps) {
  return <Atelier theme={atelierThemes["blush-garden"]} invite={props} />;
}
