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
                  {/* Thumbnail framed in iPhone */}
                  <div className="relative bg-[#FAFAFA] pt-12 pb-8 flex items-center justify-center overflow-hidden">
                    <div className="relative w-[65%] max-w-[240px] aspect-[9/19.5] rounded-[2rem] border-[6px] border-zinc-900 bg-zinc-900 overflow-hidden shadow-2xl group-hover:-translate-y-2 group-hover:shadow-3xl transition-all duration-500">
                      {/* Notch / Dynamic Island */}
                      <div className="absolute top-0 inset-x-0 flex justify-center z-20">
                        <div className="w-16 h-4 bg-zinc-900 rounded-b-xl"></div>
                      </div>
                      
                      {/* Screenshot */}
                      <img 
                        src={template.thumbnail} 
                        alt={template.name}
                        className="absolute inset-0 w-full h-full object-cover object-top"
                      />

                      {/* Hover overlay inside the phone screen */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all duration-500 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 z-30">
                        <Link
                          href={`/preview/${template.slug}`}
                          className="bg-white px-5 py-2.5 text-black text-[10px] tracking-widest uppercase hover:bg-gray-200 transition-colors mb-2"
                        >
                          View Demo
                        </Link>
                      </div>
                    </div>

                    {/* Price badge */}
                    <div className="absolute top-4 right-4 bg-charcoal/90 backdrop-blur-sm text-warm-white px-4 py-2 rounded-full text-[10px] font-semibold z-10 flex flex-col items-end">
                      {template.originalPrice && (
                        <span className="text-gray-400 line-through text-[9px] font-medium leading-none mb-0.5">
                          {formatPrice(template.originalPrice)}
                        </span>
                      )}
                      <span>{formatPrice(template.price)}</span>
                    </div>

                    {/* Exclusive badge */}
                    {template.badge && (
                      <div className="absolute bottom-4 left-0 right-0 flex justify-center z-10">
                        <span className="bg-gradient-to-r from-gold to-gold-dark text-charcoal px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-lg shadow-gold/30 ring-1 ring-white/20">
                          {template.badge}
                        </span>
                      </div>
                    )}

                    {/* Delivery badge */}
                    <div className="absolute top-4 left-4 bg-warm-white/90 backdrop-blur-sm text-charcoal px-3 py-1.5 rounded-full text-[10px] font-medium flex items-center gap-1 z-10">
                      <Clock className="w-3 h-3" />
                      {template.deliveryDays} day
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
