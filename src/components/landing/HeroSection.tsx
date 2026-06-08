"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SplineScene } from "@/components/ui/splite";
import { Spotlight } from "@/components/ui/spotlight";

export default function HeroSection() {
  return (
    <section className="relative w-full h-[100vh] bg-charcoal overflow-hidden flex items-center justify-center">
      {/* Spotlight Effect from Aceternity */}
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />

      <div className="absolute inset-0 w-full h-full z-0">
        <SplineScene 
          scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
          className="w-full h-full"
        />
      </div>

      {/* Dark gradient overlay so text remains readable */}
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/60 to-transparent z-10 pointer-events-none" />

      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <span className="text-[10px] font-medium tracking-[0.3em] uppercase text-warm-gray border border-warm-gray/30 px-4 py-2 rounded-full">
              The Next Generation of Invitations
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-[6rem] font-light text-white leading-[1] tracking-tighter"
          >
            EXPERIENCE <br />
            <span className="italic font-light text-warm-gray">Elegance</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 text-white/70 text-sm md:text-base max-w-lg leading-relaxed tracking-wide font-light"
          >
            Immersive, interactive, and undeniably premium. Bring your celebration to life with digital invitations that leave a lasting impression.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-12 flex flex-col sm:flex-row items-center gap-6"
          >
            <Link
              href="/templates"
              className="bg-white text-charcoal px-10 py-4 text-xs font-semibold tracking-[0.2em] uppercase flex items-center gap-3 hover:bg-warm-gray transition-colors group"
            >
              The Collection
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/preview/royal-udaivilas"
              className="border border-white/30 text-white px-10 py-4 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-white/10 transition-colors"
            >
              View Demo
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
