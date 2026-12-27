"use client";

import { usePathname } from "next/navigation";

/** The editor and the admin pages fill the screen, so they have no launch strip or footer. */
export default function FooterGate({ children }: { children: React.ReactNode }) {
  return /^\/(preview|admin)(\/|$)|\/details$/.test(usePathname()) ? null : children;
}
