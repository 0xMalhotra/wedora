"use client";

import Atelier from "../atelier";
import { atelierThemes } from "../atelier/themes";
import type { TemplateProps } from "../types";

export default function WinterWonderland(props: TemplateProps) {
  return <Atelier theme={atelierThemes["winter-wonderland"]} invite={props} />;
}
