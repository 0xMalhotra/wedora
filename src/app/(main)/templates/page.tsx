"use client";

import Link from "next/link";
import { getActiveTemplates } from "@/templates/registry";
import { formatPrice } from "@/lib/utils";
import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionHeading from "@/components/shared/SectionHeading";
import { Eye, ShoppingBag, Music, Image, MessageSquare, Clock } from "lucide-react";
import type { Metadata } from "next";

import { ProductCard } from "@/components/ui/product-card-1";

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
              <Link href={`/templates/${template.slug}`} className="block h-full">
                <ProductCard
                  className="h-full"
                  imageUrl={template.thumbnail}
                  title={template.name}
                  rating={4.8}
                  ratingsCount={124}
                  reviewsCount={42}
                  specifications={template.features.slice(0, 4)}
                  price={template.price}
                  originalPrice={template.originalPrice || Math.round(template.price * 1.5)}
                  isAssured={true}
                  exchangeOffer="Free Customization"
                  bankOffer={`Delivery in ${template.deliveryDays} Days`}
                />
              </Link>
            </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
