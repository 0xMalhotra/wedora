import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "About", description: "Wedora makes digital wedding invitations for Indian families." };

export default function AboutPage() {
  return (
    <div className="st-wrap st-page st-narrow">
      <h1>An invitation should feel like the wedding</h1>
      <div className="mt-6 grid gap-4 text-[19px]">
        <p>A PDF on WhatsApp gets opened once and forgotten. Wedora makes invitations that guests open again, because there is something to do in them: a swing to push, a horn to press, a temple bell to ring.</p>
        <p>They also hold what guests keep asking for: every function with its date, time and venue, directions to reach, and a way to tell the family they are coming.</p>
        <p>We are a small, new shop in India. If something isn&apos;t right, message us and you will be talking to the people who made it.</p>
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/templates" className="st-btn">See the designs</Link>
        <Link href="/contact" className="st-btn line">Contact us</Link>
      </div>
    </div>
  );
}
