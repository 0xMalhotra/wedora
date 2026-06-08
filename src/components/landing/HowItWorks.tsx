"use client";

import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionHeading from "@/components/shared/SectionHeading";
import { Search, Eye, CreditCard, Heart } from "lucide-react";

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Browse Designs",
    description: "Explore our curated collection of premium wedding invitation designs, each crafted for a unique aesthetic.",
  },
  {
    icon: Eye,
    step: "02",
    title: "Preview with Your Names",
    description: "Enter your names and wedding details to see the invitation come alive — in real time, before you buy.",
  },
  {
    icon: CreditCard,
    step: "03",
    title: "Purchase Securely",
    description: "Complete your order with our secure Razorpay checkout. No hidden fees, no surprises.",
  },
  {
    icon: Heart,
    step: "04",
    title: "Get Your Invitation",
    description: "Submit your wedding details and receive your personalized digital invitation, ready to share.",
  },
];

export default function HowItWorks() {
  return (
    <section className="section-padding bg-muted/50" id="how-it-works">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Simple Process"
          title="How It Works"
          description="From browsing to sharing — your perfect wedding invitation in four easy steps."
        />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {steps.map((step, i) => (
            <AnimatedSection key={step.step} delay={i * 0.12}>
              <div className="relative text-center group">
                {/* Connector line (desktop only) */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-px bg-gradient-to-r from-gold/30 to-gold/10" />
                )}

                {/* Icon */}
                <div className="relative mx-auto w-24 h-24 rounded-2xl bg-background border border-border flex items-center justify-center mb-6 group-hover:border-foreground/20 group-hover:shadow-lg group-hover:shadow-foreground/5 transition-all duration-500">
                  <step.icon className="w-8 h-8 text-gold" strokeWidth={1.5} />
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-foreground text-background text-[10px] font-bold flex items-center justify-center">
                    {step.step}
                  </span>
                </div>

                {/* Content */}
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
