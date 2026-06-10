"use client";

import { Check, Sparkles } from "lucide-react";
import AnimatedSection from "../shared/AnimatedSection";
import Link from "next/link";

const tiers = [
  {
    name: "Essential",
    price: "1,499",
    description: "Perfect for modern, clean, and elegant wedding announcements.",
    features: [
      "Beautiful responsive design",
      "Event timeline & details",
      "WhatsApp RSVP integration",
      "Couple photo gallery",
      "Standard animations",
      "1-year active link",
    ],
    buttonText: "Browse Essential",
    href: "/templates",
    isPopular: false,
  },
  {
    name: "Premium",
    price: "3,499",
    description: "Our most popular choice with cinematic animations and music.",
    features: [
      "Everything in Essential",
      "Cinematic scroll animations",
      "Background ambient music",
      "Interactive Google Maps",
      "Animated countdown timer",
      "Priority 24hr support",
    ],
    buttonText: "Browse Premium",
    href: "/templates",
    isPopular: true,
  },
  {
    name: "Royal",
    price: "4,999",
    description: "Bespoke ultra-luxury templates with unparalleled elegance.",
    features: [
      "Everything in Premium",
      "Custom 3D & Parallax effects",
      "Interactive scratch-to-reveal",
      "AI-generated artwork elements",
      "Custom narrations support",
      "Lifetime active link",
    ],
    buttonText: "Browse Royal",
    href: "/templates",
    isPopular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-background border-t border-border/50">
      <div className="absolute inset-0 bg-gold/5 opacity-50 blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-semibold mb-6 text-foreground">
            Simple, Transparent Pricing
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Choose the perfect tier for your wedding. No hidden fees, no subscriptions. Pay once and get a beautiful vanity URL for your big day.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier, index) => (
            <AnimatedSection 
              key={tier.name} 
              delay={index * 100}
              className={`relative flex flex-col p-8 rounded-3xl border transition-all duration-300 hover:shadow-2xl ${
                tier.isPopular 
                  ? "bg-muted border-gold/50 shadow-xl shadow-gold/5 md:-translate-y-4" 
                  : "bg-background border-border hover:border-gold/30"
              }`}
            >
              {tier.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1 shadow-lg">
                  <Sparkles className="w-4 h-4" />
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="font-heading text-2xl font-semibold mb-2">{tier.name}</h3>
                <p className="text-muted-foreground text-sm h-10">{tier.description}</p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-muted-foreground">Starting at</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-semibold text-muted-foreground">₹</span>
                  <span className="text-5xl font-bold font-heading">{tier.price}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <span className="text-foreground text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={tier.href}
                className={`w-full py-4 rounded-xl text-center font-semibold tracking-wide transition-all ${
                  tier.isPopular
                    ? "bg-gold text-white hover:bg-gold-dark shadow-md"
                    : "bg-background border-2 border-border text-foreground hover:border-gold hover:text-gold"
                }`}
              >
                {tier.buttonText}
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
