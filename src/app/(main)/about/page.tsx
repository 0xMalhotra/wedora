import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/shared/SectionHeading";

export const metadata: Metadata = { title: "About", description: "Wedora makes digital wedding invitations for Indian families." };

export default function AboutPage() {
  return (
    <section className="section-padding bg-background">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <SectionHeading label="About Wedora" title="Invitations that feel like the wedding" />
        <div className="mt-10 space-y-5 text-base leading-relaxed text-muted-foreground">
          <p>
            Wedora makes digital wedding invitations for Indian families. You choose a design, see it with your own
            names, and share one link with every guest on WhatsApp.
          </p>
          <p>
            Each invitation holds what guests actually ask for: every function with its date, time and venue, directions
            to reach, and a way to tell the family they are coming.
          </p>
        </div>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link href="/templates" className="btn-gold rounded-full px-8 py-4 text-center text-sm font-semibold uppercase tracking-widest">
            See the designs
          </Link>
          <Link href="/contact" className="btn-gold-outline rounded-full px-8 py-4 text-center text-sm font-semibold uppercase tracking-widest">
            Talk to us
          </Link>
        </div>
      </div>
    </section>
  );
}
