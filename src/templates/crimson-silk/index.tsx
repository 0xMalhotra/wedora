"use client";

import Atelier from "../atelier";
import { atelierThemes } from "../atelier/themes";
import type { TemplateProps } from "../types";

export default function CrimsonSilk(props: TemplateProps) {
  return <Atelier theme={atelierThemes["crimson-silk"]} invite={props} />;
}
