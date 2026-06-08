"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionHeading from "@/components/shared/SectionHeading";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya & Rahul",
    location: "Mumbai",
    text: "The Royal Udaivilas design was absolutely breathtaking! Our guests were amazed by the parallax effects and twinkling stars. It felt like receiving a luxury experience, not just an invitation.",
    rating: 5,
  },
  {
    name: "Ananya & Karthik",
    location: "Bangalore",
    text: "We loved how easy it was to preview the invitation with our names before purchasing. The final product exceeded our expectations — so elegant and premium.",
    rating: 5,
  },
  {
    name: "Meera & Arjun",
    location: "Delhi",
    text: "The Floral Elegance design perfectly captured the vibe of our garden wedding. The team delivered within 24 hours and handled all our revisions gracefully.",
    rating: 5,
  },
  {
    name: "Sneha & Vikram",
    location: "Jaipur",
    text: "Going digital was the best decision we made. Sharing was effortless, and the interactive countdown timer added so much excitement for our guests!",
    rating: 5,
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-padding bg-muted/50" id="testimonials">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Love Stories"
          title="What Couples Say"
          description="Hear from couples who celebrated their love with our premium digital invitations."
        />

        <AnimatedSection className="mt-16">
          <div className="relative bg-background rounded-3xl border border-gold/15 p-8 md:p-12 overflow-hidden">
            {/* Background quote mark */}
            <Quote className="absolute top-6 right-6 w-16 h-16 text-gold/8 rotate-180" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                {/* Stars */}
                <div className="flex items-center justify-center gap-1 mb-6">
                  {Array.from({ length: testimonials[activeIndex].rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>

                {/* Quote */}
                <p className="font-serif text-xl md:text-2xl text-foreground leading-relaxed italic">
                  &ldquo;{testimonials[activeIndex].text}&rdquo;
                </p>

                {/* Author */}
                <div className="mt-8">
                  <p className="font-heading text-lg font-semibold text-foreground">
                    {testimonials[activeIndex].name}
                  </p>
                  <p className="text-muted-foreground text-sm mt-1">{testimonials[activeIndex].location}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center hover:bg-gold/10 transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4 text-gold" />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === activeIndex ? "bg-gold w-6" : "bg-gold/25"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center hover:bg-gold/10 transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4 text-gold" />
              </button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
