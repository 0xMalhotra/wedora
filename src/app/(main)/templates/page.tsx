"use client";

import Link from "next/link";
import { getActiveTemplates } from "@/templates/registry";
import { formatPrice } from "@/lib/utils";
import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionHeading from "@/components/shared/SectionHeading";
import { Eye, ShoppingBag, Music, Image, MessageSquare, Clock } from "lucide-react";
import type { Metadata } from "next";

import { useState, useMemo, useEffect } from "react";
import { ProductCard } from "@/components/ui/product-card-1";

const CATEGORIES = ["All", "Hindu", "Premium", "Royal", "Floral", "Modern", "Nature", "Classic", "Winter"];

export default function TemplatesPage() {
  const allTemplates = getActiveTemplates();
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    // Support URLs like ?collection=classic
    const params = new URLSearchParams(window.location.search);
    const collection = params.get("collection");
    if (collection) {
      const formatted = collection.charAt(0).toUpperCase() + collection.slice(1).toLowerCase();
      if (CATEGORIES.includes(formatted)) {
        setActiveCategory(formatted);
      }
    }
  }, []);

  const templates = useMemo(() => {
    if (activeCategory === "All") return allTemplates;
    return allTemplates.filter(t => t.categories?.includes(activeCategory));
  }, [activeCategory, allTemplates]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <section className="section-padding pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Collection"
            title="Browse Wedding Designs"
            description="Explore our handcrafted collection of premium wedding invitations. Each design tells a unique story of love and celebration."
          />

          {/* Category Filter */}
          <div className="mt-8 flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar pb-4 gap-3">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-[#5a0000] text-[#ffd700] shadow-md border border-[#5a0000]"
                    : "bg-card text-muted-foreground border border-border hover:border-foreground/40 hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col gap-6">
            {templates.length > 0 ? (
              templates.map((template, i) => (
              <AnimatedSection key={template.id} delay={i * 0.1}>
                <Link href={`/templates/${template.slug}`} className="block h-full">
                  <ProductCard
                    className="h-full"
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
              ))
            ) : (
              <div className="text-center py-20 text-gray-500">
                <p className="text-lg">No templates found in this collection.</p>
                <button 
                  onClick={() => setActiveCategory("All")}
                  className="mt-4 text-[#5a0000] hover:underline font-medium"
                >
                  View all designs
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
