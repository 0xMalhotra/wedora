"use client";

import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionHeading from "@/components/shared/SectionHeading";
import { Leaf, Zap, Smartphone, Share2, Palette, Shield } from "lucide-react";

const benefits = [
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Go green with zero-waste digital invitations. No paper, no printing, no carbon footprint.",
  },
  {
    icon: Zap,
    title: "Instant Delivery",
    description: "Share your invitation link instantly via WhatsApp, email, or social media — reach everyone in seconds.",
  },
  {
    icon: Smartphone,
    title: "Interactive Experience",
    description: "Animated visuals, countdown timers, music, and RSVP — far more engaging than a paper card.",
  },
  {
    icon: Share2,
    title: "Easy Sharing",
    description: "One link does it all. Share with hundreds of guests effortlessly, no postal delays or lost invites.",
  },
  {
    icon: Palette,
    title: "Fully Personalized",
    description: "Your names, photos, events, venue details — every element customized to tell your unique love story.",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Your data is encrypted and secure. Only your invited guests can view your wedding details.",
  },
];

export default function WhyDigital() {
  return (
    <section className="section-padding bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Why Go Digital"
          title="The Modern Way to Invite"
          description="Digital invitations combine the elegance of traditional cards with the convenience of modern technology."
        />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, i) => (
            <AnimatedSection key={benefit.title} delay={i * 0.1}>
              <div className="p-6 rounded-2xl bg-muted/40 border border-gold/10 hover:border-gold/25 transition-all duration-400 group">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/15 transition-colors">
                  <benefit.icon className="w-5 h-5 text-gold" strokeWidth={1.5} />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
