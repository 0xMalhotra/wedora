"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[100vh] bg-black overflow-hidden flex items-center pt-24 md:pt-0">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold/10 via-black to-black z-0 pointer-events-none" />

      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Column: Text and CTAs */}
          <div className="max-w-2xl order-2 lg:order-1 pb-12 lg:pb-0">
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
              className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-light text-white leading-[1.1] tracking-tight"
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
              className="mt-6 text-white/70 text-base md:text-lg max-w-lg leading-relaxed tracking-wide font-light"
            >
              Create a lasting impression with breathtaking, interactive digital wedding invitations. Seamlessly beautifully designed and effortlessly customizable.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-10 flex flex-col sm:flex-row items-center gap-5"
            >
              <Link
                href="/templates"
                className="w-full sm:w-auto bg-white text-black px-10 py-4 text-xs font-semibold tracking-[0.2em] uppercase flex items-center justify-center gap-3 hover:bg-gray-200 transition-colors group"
              >
                Shop Collection
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#designs"
                className="w-full sm:w-auto text-center border border-white/30 text-white px-10 py-4 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-white/10 transition-colors"
              >
                Browse Designs
              </Link>
            </motion.div>

            {/* Trust Signals */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-12 flex items-center gap-4 pt-8 border-t border-white/10"
            >
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
              <div className="text-xs text-white/60 tracking-wide">
                <span className="text-white font-medium">Trusted by 10,000+</span> couples worldwide
              </div>
            </motion.div>
          </div>

          {/* Right Column: Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="order-1 lg:order-2 relative w-full aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] xl:aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
          >
            <div className="absolute inset-0 bg-black/20 z-10" />
            <Image
              src="https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=2070&auto=format&fit=crop"
              alt="Luxury Wedding Invitations"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
