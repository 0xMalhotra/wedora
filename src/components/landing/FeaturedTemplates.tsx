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
    <section className="section-padding bg-background" id="designs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Our Collection"
          title="Exquisite Wedding Designs"
          description="Each invitation is a work of art, meticulously crafted to reflect the beauty and joy of your celebration."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template, i) => (
            <AnimatedSection key={template.id} delay={i * 0.15}>
              <div className="card-premium overflow-hidden group cursor-pointer border border-[#EAEAEA]">
                {/* Thumbnail */}
                <div className="relative aspect-[3/4] bg-[#FAFAFA] overflow-hidden">
                  {/* Placeholder gradient with template initial */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-24 h-24 mx-auto flex items-center justify-center mb-4">
                        <span className="font-heading text-5xl text-foreground/20">
                          {template.name.charAt(0)}
                        </span>
                      </div>
                      <span className="font-heading text-lg text-foreground/40">{template.name}</span>
                    </div>
                  </div>

                  {/* Price badge */}
                  <div className="absolute top-4 right-4 bg-[#050505] text-[#FFFFFF] px-4 py-2 text-[10px] uppercase tracking-widest">
                    {formatPrice(template.price)}
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-all duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="flex gap-3">
                      <Link
                        href={`/preview/${template.slug}`}
                        className="bg-white border border-[#050505] px-6 py-3 text-[#050505] text-[10px] tracking-widest uppercase hover:bg-[#FAFAFA] transition-colors"
                      >
                        Demo
                      </Link>
                      <Link
                        href={`/templates/${template.slug}`}
                        className="bg-[#050505] border border-[#050505] px-6 py-3 text-[#FFFFFF] text-[10px] tracking-widest uppercase hover:bg-[#1a1a1a] transition-colors"
                      >
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Card content */}
                <div className="p-6">
                  <h3 className="font-heading text-2xl font-light text-foreground tracking-tight">{template.name}</h3>
                  <p className="mt-3 text-muted-foreground text-sm leading-relaxed font-light">
                    {template.shortDescription}
                  </p>
                  <div className="mt-6 flex items-center gap-3 flex-wrap border-t border-[#EAEAEA] pt-4">
                    {template.features.slice(0, 3).map((feature) => (
                      <span
                        key={feature}
                        className="text-[9px] tracking-[0.2em] uppercase text-muted-foreground"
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
