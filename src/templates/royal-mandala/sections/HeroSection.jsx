"use client";
import { findWeddingEvent, formatDay } from '../../shared/helpers'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

/** @param {import("../../types").TemplateProps} props */
export default function HeroSection({ brideName, groomName, weddingDate, events }) {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const archScale = useTransform(scrollYProgress, [0, 1], [1, 1.15])

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pb-16 pt-4 md:px-8 md:pb-20 md:pt-36"
    >
      {/* 1. Cinematic Background Layers */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0"
        style={{ 
          scale: archScale,
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(122,26,46,0.72)_0%,rgba(90,10,26,0.62)_34%,rgba(32,5,10,0.96)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(126,24,44,0.2),transparent_32%,rgba(201,168,76,0.07)_55%,transparent_76%)]" />
        <div className="hero-mandala-texture absolute inset-0 opacity-[0.045] mix-blend-screen" />
        <div className="cinematic-vignette absolute inset-0 opacity-80" />

        {/* Simplified Mughal Arch Frame Overlay */}
        <svg
          viewBox="0 0 1000 1080"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-x-0 top-0 z-10 h-full w-full text-gold opacity-35 mix-blend-screen"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="heroArchGold" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#E8D48B" stopOpacity="0.3" />
              <stop offset="48%" stopColor="#C9A84C" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#A07C2A" stopOpacity="0.25" />
            </linearGradient>
          </defs>
          <path
            d="M196 1048V368C196 186 324 80 500 80s304 106 304 288v680"
            fill="none"
            stroke="url(#heroArchGold)"
            strokeLinecap="round"
            strokeWidth="3.2"
          />
          <path
            d="M244 1048V388C244 232 350 132 500 132s256 100 256 256v660"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeOpacity="0.46"
            strokeWidth="1.2"
          />
          <path
            d="M162 1048V346C162 152 306 42 500 42s338 110 338 304v702"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeOpacity="0.26"
            strokeWidth="0.8"
          />
          <path
            d="M276 1048V412C276 270 374 178 500 178s224 92 224 234v636"
            fill="none"
            stroke="currentColor"
            strokeDasharray="2 18"
            strokeLinecap="round"
            strokeOpacity="0.18"
            strokeWidth="0.7"
          />
          <path
            d="M305 242c48-74 114-110 195-110s147 36 195 110"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeOpacity="0.24"
            strokeWidth="0.9"
          />
        </svg>

        {/* Palace Silhouette (Bottom) */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0 z-[5] h-72 opacity-25"
          style={{
            background: 'linear-gradient(to top, rgba(18, 3, 7, 0.92), transparent)',
            maskImage: 'linear-gradient(to top, black 28%, transparent 100%)',
          }}
        >
          <div className="absolute bottom-0 left-1/2 h-56 w-full max-w-6xl -translate-x-1/2 opacity-30">
            <svg viewBox="0 0 1200 260" className="h-full w-full fill-gold" aria-hidden="true">
              <path d="M0 260h1200v-40H0z" />
              <path d="M98 220v-66h54v66h42v-92h58v92h64v-70h68v70h80v-96c0-55 40-98 96-118 56 20 96 63 96 118v96h80v-70h68v70h64v-92h58v92h42v-66h54v66h108v40H98z" />
              <path d="M532 220v-82c0-38 28-68 68-82 40 14 68 44 68 82v82z" opacity="0.72" />
              <path d="M214 128c8-28 28-48 67-60 39 12 59 32 67 60zM852 128c8-28 28-48 67-60 39 12 59 32 67 60z" opacity="0.68" />
            </svg>
          </div>
        </div>
      </motion.div>

      {/* Minimal corner ornaments */}
      <div className="pointer-events-none absolute left-5 top-5 z-10 h-24 w-24 border-l border-t border-gold/18 md:left-10 md:top-10 md:h-32 md:w-32">
        <div className="absolute left-5 top-5 h-10 w-10 rounded-tl-full border-l border-t border-gold/14" />
      </div>
      <div className="pointer-events-none absolute right-5 top-5 z-10 h-24 w-24 border-r border-t border-gold/18 md:right-10 md:top-10 md:h-32 md:w-32">
        <div className="absolute right-5 top-5 h-10 w-10 rounded-tr-full border-r border-t border-gold/14" />
      </div>

      {/* 2. Main Center Content Container */}
      <motion.div
        className="hero-content relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center text-center"
        style={{ y, opacity }}
      >
        {/* Om / Shubh Vivah Ornament */}
        <motion.div
          className="relative -top-10 mb-2 md:top-0 md:mb-10"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, type: 'spring' }}
        >
          <div className="relative">
            <motion.div
              className="absolute inset-0 rounded-full bg-gold/10 blur-2xl"
              animate={{ scale: [1, 1.25, 1], opacity: [0.16, 0.28, 0.16] }}
              transition={{ duration: 4.5, repeat: Infinity }}
            />
            <span className="hero-om-symbol hero-soft-gold-glow relative z-10 font-display text-4xl text-gold md:text-5xl">
              ॐ
            </span>
          </div>
          <motion.p
            className="mt-4 font-sans text-[10px] uppercase tracking-[0.48em] text-gold/50 md:text-xs pl-[0.48em]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Shubh Vivah
          </motion.p>
        </motion.div>

        {/* "Together with their families" */}
        <motion.p
          className="relative -top-10 mb-2 font-sans text-[10px] uppercase tracking-[0.42em] text-gold/45 md:top-0 md:mb-10 md:text-xs pl-[0.42em]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          Together with their families
        </motion.p>

        {/* 3. The Grand Names Section */}
        <div className="mb-10 flex w-full flex-col items-center md:mb-12">
          <motion.h1
            className="gold-text hero-name hero-name-shadow"
            style={{ fontFamily: 'var(--font-cursive)' }}
            initial={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.5, delay: 1, ease: 'easeOut' }}
          >
            {brideName}
          </motion.h1>

          <motion.div
            className="my-5 flex items-center justify-center gap-6 md:my-8 md:gap-10"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.8, type: 'spring' }}
          >
            <div className="h-px w-16 bg-gradient-to-r from-transparent via-gold/30 to-transparent md:w-36" />
            <motion.div
              className="hero-soft-gold-glow text-3xl text-gold md:text-5xl"
              style={{ fontFamily: 'var(--font-cursive)' }}
              animate={{ opacity: [0.78, 1, 0.78] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              &
            </motion.div>
            <div className="h-px w-16 bg-gradient-to-r from-transparent via-gold/30 to-transparent md:w-36" />
          </motion.div>

          <motion.h1
            className="gold-text hero-name hero-name-shadow"
            style={{ fontFamily: 'var(--font-cursive)' }}
            initial={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.5, delay: 1.4, ease: 'easeOut' }}
          >
            {groomName}
          </motion.h1>
        </div>

        {/* 4. Ceremony Details */}
        <motion.div
          className="relative top-10 mb-8 md:top-0 md:mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.2 }}
        >
          <p className="mb-5 font-sans text-[10px] uppercase tracking-[0.38em] text-gold/40 md:text-xs pl-[0.38em]">
            Request the honour of your presence at
          </p>
          <h2
            className="hero-soft-gold-glow text-xl uppercase tracking-[0.28em] text-gold/75 md:text-2xl pl-[0.28em]"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 500 }}
          >
            Wedding Ceremony
          </h2>
        </motion.div>

        {/* 5. Luxury Date Badge */}
        <motion.div
          className="hero-date-panel group relative overflow-hidden top-10 md:top-0"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.6, type: 'spring' }}
          whileHover={{ scale: 1.025 }}
        >
          <div className="absolute left-3 top-3 h-7 w-7 border-l border-t border-gold/24" />
          <div className="absolute right-3 top-3 h-7 w-7 border-r border-t border-gold/24" />
          <div className="absolute bottom-3 left-3 h-7 w-7 border-b border-l border-gold/24" />
          <div className="absolute bottom-3 right-3 h-7 w-7 border-b border-r border-gold/24" />

          <p className="mb-5 font-sans text-[10px] uppercase tracking-[0.48em] text-gold/55 md:text-xs pl-[0.48em]">
            Save The Date
          </p>
          <p
            className="gold-text hero-date-shadow mb-4 text-4xl md:text-5xl"
            style={{ fontFamily: 'var(--font-serif)', fontWeight: 700 }}
          >
            {formatDay(weddingDate)}
          </p>
          <p className="font-serif text-base tracking-widest text-ivory/60 md:text-lg">
            {[formatDay(weddingDate, { weekday: 'long' }), findWeddingEvent(events)?.time].filter(Boolean).join(' · ')}
          </p>
        </motion.div>

        <div className="relative top-10 mt-8 flex items-center gap-4 opacity-45 md:top-0 md:mt-10" aria-hidden="true">
          <span className="hero-diya" />
          <span className="h-px w-12 bg-gradient-to-r from-transparent via-gold/24 to-transparent" />
          <span className="hero-diya" />
        </div>

        {/* 6. Scroll Indicator */}
        <motion.div
          className="relative top-16 mt-10 md:top-0 md:mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5 }}
        >
          <motion.div
            className="group flex cursor-pointer flex-col items-center gap-3"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            onClick={() => document.getElementById('countdown')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <p className="font-sans text-[10px] uppercase tracking-[0.4em] text-gold/65 transition-colors group-hover:text-gold pl-[0.4em]">
              Scroll to explore
            </p>
            <div className="flex h-12 w-8 justify-center rounded-full border border-gold/30 p-2">
              <motion.div
                className="h-3 w-1 rounded-full bg-gold"
                animate={{ y: [0, 14, 0], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Decorative Bottom Glow */}
      <div className="absolute bottom-12 left-1/2 z-[15] h-px w-1/2 -translate-x-1/2 rounded-full bg-gold/10 blur-xl" />
    </section>
  )
}



