"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-pattern">
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top-left gold radial */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        {/* Bottom-right gold radial */}
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        {/* Center subtle glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/[0.03] rounded-full blur-3xl" />
      </div>

      {/* Floating decorative dots */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-gold/30"
            style={{
              // eslint-disable-next-line react-hooks/purity
              top: `${20 + Math.random() * 60}%`,
              // eslint-disable-next-line react-hooks/purity
              left: `${10 + Math.random() * 80}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              // eslint-disable-next-line react-hooks/purity
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              // eslint-disable-next-line react-hooks/purity
              delay: Math.random() * 2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold" />
          <span className="text-xs font-medium tracking-widest uppercase text-gold-dark">
            Premium Digital Invitations
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-charcoal leading-[1.1] tracking-tight"
        >
          Beautiful Digital
          <br />
          <span className="text-gradient-gold">Wedding Invitations</span>
          <br />
          for Modern Couples
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6 text-warm-gray text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
        >
          Personalized wedding websites crafted with elegance. Choose from premium designs, preview
          with your names, and share your celebration with the world.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/templates"
            className="btn-gold px-8 py-4 rounded-full text-sm font-semibold tracking-widest uppercase flex items-center gap-2 group"
          >
            Browse Designs
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/preview/royal-udaivilas"
            className="btn-gold-outline px-8 py-4 rounded-full text-sm font-semibold tracking-widest uppercase"
          >
            View Demo
          </Link>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-6 text-warm-gray/60 text-xs tracking-wide"
        >
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            100+ Happy Couples
          </span>
          <span className="w-px h-3 bg-warm-gray/20" />
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            Premium Designs
          </span>
          <span className="w-px h-3 bg-warm-gray/20" />
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            24hr Delivery
          </span>
        </motion.div>
      </div>
    </section>
  );
}
