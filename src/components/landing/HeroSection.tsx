"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-warm-white">
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        
        {/* Tiny stark label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <span className="text-[10px] font-medium tracking-[0.3em] uppercase text-warm-gray">
            Est. 2024 • Bespoke Digital Design
          </span>
        </motion.div>

        {/* Massive Editorial Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-heading text-6xl sm:text-7xl md:text-8xl lg:text-[7rem] font-medium text-charcoal leading-[0.9] tracking-tighter"
        >
          THE MODERN <br />
          <span className="italic font-light text-warm-gray">Invitation</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 text-charcoal/80 text-sm md:text-base max-w-xl mx-auto leading-relaxed tracking-wide font-light"
        >
          Elevate your celebration with meticulously crafted digital invitations. No paper. No wait. Pure elegance.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link
            href="/templates"
            className="btn-gold px-12 py-5 text-xs font-semibold tracking-[0.2em] uppercase flex items-center gap-3 group"
          >
            The Collection
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/preview/royal-udaivilas"
            className="btn-gold-outline px-12 py-5 text-xs font-semibold tracking-[0.2em] uppercase"
          >
            View Demo
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
