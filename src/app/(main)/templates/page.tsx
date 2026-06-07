"use client";

import Link from "next/link";
import { getActiveTemplates } from "@/templates/registry";
import { formatPrice } from "@/lib/utils";
import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionHeading from "@/components/shared/SectionHeading";
import { Eye, ShoppingBag, Music, Image, MessageSquare, Clock } from "lucide-react";
import type { Metadata } from "next";

function FeatureIcon({ has, icon: Icon, label }: { has: boolean; icon: React.ElementType; label: string }) {
  if (!has) return null;
  return (
    <span className="flex items-center gap-1 text-[10px] tracking-wider uppercase text-gold-dark/70 bg-gold/10 px-2 py-1 rounded-full">
      <Icon className="w-3 h-3" />
      {label}
    </span>
  );
}

export default function TemplatesPage() {
  const templates = getActiveTemplates();

  return (
    <div className="min-h-screen bg-warm-white">
      {/* Header */}
      <section className="section-padding bg-pattern pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Collection"
            title="Browse Wedding Designs"
            description="Explore our handcrafted collection of premium wedding invitations. Each design tells a unique story of love and celebration."
          />
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {templates.map((template, i) => (
              <AnimatedSection key={template.id} delay={i * 0.1}>
                <div className="card-premium rounded-2xl overflow-hidden group h-full flex flex-col">
                  {/* Thumbnail */}
                  <div className="relative aspect-[3/4] bg-gradient-to-br from-champagne to-cream overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-24 h-24 mx-auto rounded-full bg-gold/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500">
                          <span className="font-heading text-4xl text-gold/40">
                            {template.name.charAt(0)}
                          </span>
                        </div>
                        <span className="font-heading text-xl text-charcoal/30">{template.name}</span>
                      </div>
                    </div>

                    {/* Price badge */}
                    <div className="absolute top-4 right-4 bg-charcoal/90 backdrop-blur-sm text-warm-white px-4 py-2 rounded-full text-sm font-semibold">
                      {formatPrice(template.price)}
                    </div>

                    {/* Delivery badge */}
                    <div className="absolute top-4 left-4 bg-warm-white/90 backdrop-blur-sm text-charcoal px-3 py-1.5 rounded-full text-[10px] font-medium flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {template.deliveryDays} day delivery
                    </div>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/50 transition-all duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <div className="flex flex-col sm:flex-row gap-3">
                        <Link
                          href={`/preview/${template.slug}`}
                          className="bg-warm-white/95 backdrop-blur-sm px-5 py-3 rounded-full text-charcoal text-xs font-semibold flex items-center gap-2 hover:bg-white transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                          View Demo
                        </Link>
                        <Link
                          href={`/templates/${template.slug}`}
                          className="btn-gold px-5 py-3 rounded-full text-xs font-semibold flex items-center gap-2"
                        >
                          <ShoppingBag className="w-4 h-4" />
                          Select Design
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Card content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-heading text-xl font-semibold text-charcoal">{template.name}</h3>
                    <p className="mt-2 text-warm-gray text-sm leading-relaxed flex-1">
                      {template.shortDescription}
                    </p>

                    {/* Feature badges */}
                    <div className="mt-4 flex items-center gap-2 flex-wrap">
                      <FeatureIcon has={template.hasMusic} icon={Music} label="Music" />
                      <FeatureIcon has={template.hasGallery} icon={Image} label="Gallery" />
                      <FeatureIcon has={template.hasRSVP} icon={MessageSquare} label="RSVP" />
                      <FeatureIcon has={template.hasCountdown} icon={Clock} label="Countdown" />
                    </div>

                    {/* CTA */}
                    <div className="mt-5 flex gap-3">
                      <Link
                        href={`/preview/${template.slug}`}
                        className="flex-1 btn-gold-outline py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase text-center"
                      >
                        Preview
                      </Link>
                      <Link
                        href={`/templates/${template.slug}`}
                        className="flex-1 btn-gold py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase text-center"
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
