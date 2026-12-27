"use client";

import Link from "next/link";
import { getActiveTemplates } from "@/templates/registry";
import { formatPrice } from "@/lib/utils";
import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionHeading from "@/components/shared/SectionHeading";
import { Eye, ShoppingBag } from "lucide-react";
import { ProductCard } from "@/components/ui/product-card-1";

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

        <div className="mt-16 flex flex-col gap-6 max-w-5xl mx-auto">
          {templates.map((template, i) => (
            <AnimatedSection key={template.id} delay={i * 0.15}>
              <Link href={`/templates/${template.slug}`} className="block">
                <ProductCard
                  themeGradient={template.themeGradient}
                  slug={template.slug}
                  title={template.name}
                  rating={4.8}
                  ratingsCount={template.isNew ? 0 : 124}
                  reviewsCount={42}
                  specifications={template.features.slice(0, 4)}
                  price={template.price}
                  originalPrice={template.originalPrice || (template.isNew ? template.price : Math.round(template.price * 1.5))}
                  isAssured={true}
                  exchangeOffer="Free customization included"
                  bankOffer={template.deliveryDays === 0 ? "Instant Delivery" : `Delivery in ${template.deliveryDays} Days`}
                />
              </Link>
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
