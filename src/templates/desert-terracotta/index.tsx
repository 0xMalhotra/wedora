"use client";

import Atelier from "../atelier";
import { atelierThemes } from "../atelier/themes";
import type { TemplateProps } from "../types";

export default function DesertTerracotta(props: TemplateProps) {
  return <Atelier theme={atelierThemes["desert-terracotta"]} invite={props} />;
}
