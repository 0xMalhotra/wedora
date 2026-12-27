import Link from "next/link";
import { APP_NAME } from "@/lib/constants";

/** A shagun envelope with its coin. */
export function Mark() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden>
      <rect x="2" y="7" width="36" height="27" rx="6" fill="#c4145a" />
      <path d="M3.500 10.500L20 22.500L36.500 10.500" fill="none" stroke="#fff" strokeWidth="2.600" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="20" cy="22" r="7.400" fill="#ffbe2e" stroke="#c4145a" strokeWidth="2.200" />
      <circle cx="20" cy="22" r="2.500" fill="#c4145a" />
    </svg>
  );
}
export default function Logo() {
  return <Link href="/" className="st-logo" aria-label={`${APP_NAME}, home`}><Mark />{APP_NAME.toLowerCase()}</Link>;
}
