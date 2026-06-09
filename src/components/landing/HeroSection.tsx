"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[100vh] bg-black overflow-hidden flex items-center pt-24 md:pt-0">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold/10 via-black to-black z-0 pointer-events-none" />

      <div className="relative z-20 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex flex-col items-center justify-center py-20">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 inline-flex items-center gap-2 border border-white/10 bg-white/5 rounded-full px-4 py-2 backdrop-blur-sm"
          >
            <span className="flex h-2 w-2 rounded-full bg-gold animate-pulse"></span>
            <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-warm-gray">
              Premium Digital Invitations
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-light text-white leading-[1.1] tracking-tight"
          >
            Give your wedding <br />
            <span className="italic font-light text-transparent bg-clip-text bg-gradient-to-r from-gold to-yellow-600">the invitation</span> <br />
            it deserves.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 text-white/70 text-base md:text-xl max-w-2xl mx-auto leading-relaxed tracking-wide font-light"
          >
            Create a lasting impression with breathtaking, interactive digital wedding invitations. Beautifully designed and effortlessly customizable.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5"
          >
            <Link
              href="/templates"
              className="w-full sm:w-auto bg-white text-black px-12 py-5 text-xs font-semibold tracking-[0.2em] uppercase flex items-center justify-center gap-3 hover:bg-gray-200 transition-colors group"
            >
              Shop Collection
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/preview/royal-udaivilas"
              className="w-full sm:w-auto text-center border border-white/30 text-white px-12 py-5 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-white/10 transition-colors"
            >
              View Demo
            </Link>
          </motion.div>

          {/* Trust Signals */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-16 flex flex-col items-center gap-4 pt-8 border-t border-white/10 w-full max-w-md mx-auto"
          >
            <div className="flex gap-1 justify-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-5 h-5 fill-gold text-gold" />
              ))}
            </div>
            <div className="text-sm text-white/60 tracking-wide">
              <span className="text-white font-medium">Trusted by 10,000+</span> couples worldwide
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
