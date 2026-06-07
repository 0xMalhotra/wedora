"use client";

import Link from "next/link";
import { getActiveTemplates } from "@/templates/registry";
import { formatPrice } from "@/lib/utils";
import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionHeading from "@/components/shared/SectionHeading";
import { Eye, ShoppingBag } from "lucide-react";

export default function FeaturedTemplates() {
  const templates = getActiveTemplates().slice(0, 3);

  return (
    <section className="section-padding bg-warm-white" id="designs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Our Collection"
          title="Exquisite Wedding Designs"
          description="Each invitation is a work of art, meticulously crafted to reflect the beauty and joy of your celebration."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template, i) => (
            <AnimatedSection key={template.id} delay={i * 0.15}>
              <div className="card-premium rounded-2xl overflow-hidden group cursor-pointer">
                {/* Thumbnail */}
                <div className="relative aspect-[3/4] bg-gradient-to-br from-champagne to-cream overflow-hidden">
                  {/* Placeholder gradient with template initial */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-20 h-20 mx-auto rounded-full bg-gold/10 flex items-center justify-center mb-3">
                        <span className="font-heading text-3xl text-gold/50">
                          {template.name.charAt(0)}
                        </span>
                      </div>
                      <span className="font-heading text-lg text-charcoal/40">{template.name}</span>
                    </div>
                  </div>

                  {/* Price badge */}
                  <div className="absolute top-4 right-4 bg-charcoal/90 backdrop-blur-sm text-warm-white px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide">
                    {formatPrice(template.price)}
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-all duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="flex gap-3">
                      <Link
                        href={`/preview/${template.slug}`}
                        className="bg-warm-white/90 backdrop-blur-sm px-4 py-2.5 rounded-full text-charcoal text-xs font-semibold flex items-center gap-2 hover:bg-white transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        View Demo
                      </Link>
                      <Link
                        href={`/templates/${template.slug}`}
                        className="btn-gold px-4 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        Select
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Card content */}
                <div className="p-6">
                  <h3 className="font-heading text-xl font-semibold text-charcoal">{template.name}</h3>
                  <p className="mt-2 text-warm-gray text-sm leading-relaxed">
                    {template.shortDescription}
                  </p>
                  <div className="mt-4 flex items-center gap-2 flex-wrap">
                    {template.features.slice(0, 3).map((feature) => (
                      <span
                        key={feature}
                        className="text-[10px] tracking-wider uppercase text-gold-dark/70 bg-gold/10 px-2.5 py-1 rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center mt-12">
          <Link
            href="/templates"
            className="btn-gold-outline px-8 py-3 rounded-full text-sm font-semibold tracking-widest uppercase inline-block"
          >
            View All Designs
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
