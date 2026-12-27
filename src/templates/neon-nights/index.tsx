"use client";

import Atelier from "../atelier";
import { atelierThemes } from "../atelier/themes";
import type { TemplateProps } from "../types";

export default function NeonNights(props: TemplateProps) {
  return <Atelier theme={atelierThemes["neon-nights"]} invite={props} />;
}
