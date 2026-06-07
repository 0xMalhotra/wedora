"use client";

import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionHeading from "@/components/shared/SectionHeading";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_WHATSAPP } from "@/lib/constants";
import { Mail, Phone, MessageCircle } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="section-padding bg-cream/50" id="contact">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Get in Touch"
          title="We&apos;d Love to Hear From You"
          description="Have questions or need help choosing the perfect design? Reach out to us."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <AnimatedSection delay={0}>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="block p-8 rounded-2xl bg-warm-white border border-gold/10 hover:border-gold/25 transition-all text-center group"
            >
              <div className="w-14 h-14 mx-auto rounded-xl bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/15 transition-colors">
                <Mail className="w-6 h-6 text-gold" strokeWidth={1.5} />
              </div>
              <h3 className="font-heading text-lg font-semibold text-charcoal mb-1">Email Us</h3>
              <p className="text-warm-gray text-sm">{CONTACT_EMAIL}</p>
            </a>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <a
              href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}
              className="block p-8 rounded-2xl bg-warm-white border border-gold/10 hover:border-gold/25 transition-all text-center group"
            >
              <div className="w-14 h-14 mx-auto rounded-xl bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/15 transition-colors">
                <Phone className="w-6 h-6 text-gold" strokeWidth={1.5} />
              </div>
              <h3 className="font-heading text-lg font-semibold text-charcoal mb-1">Call Us</h3>
              <p className="text-warm-gray text-sm">{CONTACT_PHONE}</p>
            </a>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <a
              href={`https://wa.me/${CONTACT_WHATSAPP}?text=Hi! I'm interested in a wedding invitation.`}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-8 rounded-2xl bg-warm-white border border-gold/10 hover:border-gold/25 transition-all text-center group"
            >
              <div className="w-14 h-14 mx-auto rounded-xl bg-emerald-50 flex items-center justify-center mb-4 group-hover:bg-emerald-100 transition-colors">
                <MessageCircle className="w-6 h-6 text-emerald-600" strokeWidth={1.5} />
              </div>
              <h3 className="font-heading text-lg font-semibold text-charcoal mb-1">WhatsApp</h3>
              <p className="text-warm-gray text-sm">Chat with us</p>
            </a>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
