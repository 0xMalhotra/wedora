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
                        className="bg-white px-5 py-2.5 text-black text-[10px] tracking-widest uppercase hover:bg-gray-200 transition-colors"
                      >
                        View Demo
                      </Link>
                    </div>
                  </div>

                  {/* Price badge */}
                  <div className="absolute top-4 right-4 bg-[#050505] text-[#FFFFFF] px-4 py-2 text-[10px] uppercase tracking-widest z-10 flex flex-col items-end">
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
                      <span className="bg-gradient-to-r from-gold to-gold-dark text-charcoal px-4 py-1.5 text-[10px] uppercase tracking-widest font-bold shadow-lg shadow-gold/20">
                        {template.badge}
                      </span>
                    </div>
                  )}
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
