"use client";

import Atelier from "../atelier";
import { atelierThemes } from "../atelier/themes";
import type { TemplateProps } from "../types";

export default function EtherealIvory(props: TemplateProps) {
  return <Atelier theme={atelierThemes["ethereal-ivory"]} invite={props} />;
}
