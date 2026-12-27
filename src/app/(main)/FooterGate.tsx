"use client";

import { usePathname } from "next/navigation";

/** The editor fills the screen, so it has no footer. */
export default function FooterGate({ children }: { children: React.ReactNode }) {
  return /^\/preview\/|\/details$/.test(usePathname()) ? null : children;
}
