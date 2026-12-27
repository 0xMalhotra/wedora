"use client";

import Atelier from "../atelier";
import { atelierThemes } from "../atelier/themes";
import type { TemplateProps } from "../types";

export default function EmeraldForest(props: TemplateProps) {
  return <Atelier theme={atelierThemes["emerald-forest"]} invite={props} />;
}
