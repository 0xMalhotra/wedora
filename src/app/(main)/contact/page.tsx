import type { Metadata } from "next";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_WHATSAPP } from "@/lib/constants";
import { Questions } from "@/components/store/sections";

export const metadata: Metadata = { title: "Help and contact", description: "Talk to Wedora on WhatsApp, by phone or by email." };

export default function ContactPage() {
  const ways = [
    { Icon: MessageCircle, label: "WhatsApp", text: "The quickest way to reach us", href: `https://wa.me/${CONTACT_WHATSAPP}` },
    { Icon: Phone, label: "Call", text: CONTACT_PHONE, href: `tel:${CONTACT_PHONE.replace(/\s/g, "")}` },
    { Icon: Mail, label: "Email", text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  ];
  return (
    <>
      <div className="st-wrap" style={{ paddingTop: 40 }}>
        <h1 className="text-[clamp(32px,5vw,46px)]">How can we help?</h1>
        <p className="st-lead">If it is about an order, keep the order number from My orders ready.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {ways.map(({ Icon, label, text, href }) => (
            <a key={label} href={href} className="st-panel flex items-center gap-4 hover:border-foreground">
              <Icon size={28} className="flex-none text-primary" aria-hidden />
              <span className="min-w-0"><b className="block text-[19px]">{label}</b><span className="text-muted-foreground [overflow-wrap:anywhere]">{text}</span></span>
            </a>
          ))}
        </div>
      </div>
      <Questions />
    </>
  );
}
