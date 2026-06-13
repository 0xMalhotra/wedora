"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTemplateBySlug } from "@/templates/registry";
import { formatPrice } from "@/lib/utils";
import AnimatedSection from "@/components/shared/AnimatedSection";
import GoldDivider from "@/components/shared/GoldDivider";
import {
  Check,
  Eye,
  ShoppingBag,
  Clock,
  Music,
  Image,
  MessageSquare,
  Sparkles,
  CalendarDays,
  MapPin,
} from "lucide-react";

export default function TemplateDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const template = getTemplateBySlug(slug);

  if (!template) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-warm-white">
      {/* Hero */}
      <section className="section-padding bg-pattern">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Preview image */}
            <AnimatedSection>
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-gradient-to-br from-champagne to-cream border border-gold/20">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto rounded-full bg-gold/10 flex items-center justify-center mb-4">
                      <span className="font-heading text-5xl text-gold/40">
                        {template.name.charAt(0)}
                      </span>
                    </div>
                    <span className="font-heading text-2xl text-charcoal/30">{template.name}</span>
                    <p className="text-warm-gray/50 text-sm mt-2">Preview Image</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Details */}
            <AnimatedSection delay={0.15}>
              <div>
                <p className="text-gold text-xs font-semibold tracking-[0.3em] uppercase mb-3">
                  Wedding Invitation Design
                </p>
                <h1 className="font-heading text-4xl md:text-5xl font-semibold text-charcoal leading-tight">
                  {template.name}
                </h1>
                <p className="mt-4 text-warm-gray text-lg leading-relaxed">
                  {template.description}
                </p>

                {template.badge && (
                  <div className="mt-4 inline-block bg-gradient-to-r from-gold to-gold-dark text-charcoal px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-lg shadow-gold/20">
                    {template.badge}
                  </div>
                )}

                {/* Price */}
                <div className="mt-6 flex items-baseline gap-3">
                  <div className="font-heading text-4xl font-semibold text-charcoal flex items-center gap-3">
                    {template.originalPrice && (
                      <span className="text-gray-400 line-through text-2xl font-medium">
                        {formatPrice(template.originalPrice)}
                      </span>
                    )}
                    {formatPrice(template.price)}
                  </div>
                  <span className="text-warm-gray text-sm">one-time payment</span>
                </div>

                {/* Delivery */}
                <div className="mt-3 flex items-center gap-2 text-warm-gray text-sm">
                  <Clock className="w-4 h-4 text-gold" />
                  {template.deliveryDays === 0 ? "Instant delivery" : `Delivered within ${template.deliveryDays} business days`}
                </div>

                <GoldDivider className="my-8" />

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href={`/preview/${template.slug}`}
                    className="btn-gold-outline px-8 py-4 rounded-full text-sm font-semibold tracking-widest uppercase flex items-center justify-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    View Live Demo
                  </Link>
                  <Link
                    href={`/checkout/${template.slug}`}
                    className="btn-gold px-8 py-4 rounded-full text-sm font-semibold tracking-widest uppercase flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Order This Design
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-cream/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="font-heading text-2xl md:text-3xl font-semibold text-charcoal text-center mb-12">
              Features Included
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {template.features.map((feature, i) => (
              <AnimatedSection key={feature} delay={i * 0.05}>
                <div className="flex items-center gap-3 p-4 rounded-xl bg-warm-white border border-gold/10">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-gold" />
                  </div>
                  <span className="text-charcoal text-sm font-medium">{feature}</span>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Supported capabilities */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Music, label: "Music", active: template.hasMusic },
              { icon: Image, label: "Photo Gallery", active: template.hasGallery },
              { icon: MessageSquare, label: "RSVP", active: template.hasRSVP },
              { icon: Sparkles, label: "Countdown", active: template.hasCountdown },
            ].map((cap) => (
              <AnimatedSection key={cap.label}>
                <div
                  className={`text-center p-4 rounded-xl border ${
                    cap.active
                      ? "bg-gold/5 border-gold/20 text-charcoal"
                      : "bg-warm-white border-gray-200 text-warm-gray/50"
                  }`}
                >
                  <cap.icon className={`w-5 h-5 mx-auto mb-2 ${cap.active ? "text-gold" : "text-gray-300"}`} />
                  <span className="text-xs font-medium">{cap.label}</span>
                  <span className={`block text-[10px] mt-1 ${cap.active ? "text-emerald-600" : "text-warm-gray/40"}`}>
                    {cap.active ? "Included" : "Not included"}
                  </span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Events */}
      <section className="section-padding bg-warm-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="font-heading text-2xl md:text-3xl font-semibold text-charcoal mb-4">
              Supported Events
            </h2>
            <p className="text-warm-gray text-sm mb-8">
              This design supports the following wedding events
            </p>
          </AnimatedSection>

          <div className="flex flex-wrap justify-center gap-3">
            {template.supportedEvents.map((event, i) => (
              <AnimatedSection key={event} delay={i * 0.05}>
                <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cream border border-gold/15 text-charcoal text-sm font-medium">
                  <CalendarDays className="w-3.5 h-3.5 text-gold" />
                  {event}
                </span>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section-padding bg-charcoal text-center">
        <div className="max-w-2xl mx-auto px-4">
          <AnimatedSection>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-warm-white mb-4">
              Ready to Order?
            </h2>
            <p className="text-warm-white/60 mb-8">
              Preview your invitation with your names first, then order when you&apos;re ready.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={`/preview/${template.slug}`}
                className="btn-gold-outline px-8 py-4 rounded-full text-sm font-semibold tracking-widest uppercase"
              >
                Try Live Demo
              </Link>
              <Link
                href={`/checkout/${template.slug}`}
                className="btn-gold px-8 py-4 rounded-full text-sm font-semibold tracking-widest uppercase"
              >
                Order Now — {formatPrice(template.price)}
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
