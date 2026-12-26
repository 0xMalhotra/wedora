import type { Metadata } from "next";
import ContactSection from "@/components/landing/ContactSection";

export const metadata: Metadata = { title: "Contact", description: "Talk to Wedora on WhatsApp, by phone or by email." };

export default function ContactPage() {
  return <ContactSection />;
}
