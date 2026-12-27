"use client";

import Atelier from "../atelier";
import { atelierThemes } from "../atelier/themes";
import type { TemplateProps } from "../types";

export default function OceanBreeze(props: TemplateProps) {
  return <Atelier theme={atelierThemes["ocean-breeze"]} invite={props} />;
}
