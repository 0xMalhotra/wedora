"use client";
import { motion } from 'framer-motion'

export default function SectionHeading({ subtitle, title, description }) {
  return (
    <div className="flex flex-col items-center justify-center text-center mb-48 md:mb-32 px-6 md:px-8 w-full">
      {subtitle && (
        <motion.p
          className="text-gold/70 tracking-[0.4em] uppercase text-base md:text-lg pl-[0.4em]"
          style={{ fontFamily: 'var(--font-sans)', marginBottom: '32px' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {subtitle}
        </motion.p>
      )}
      <motion.h2
        className="text-5xl md:text-6xl lg:text-7xl gold-text mb-8 pt-4 pb-2 leading-[1.3] text-center"
        style={{ fontFamily: 'var(--font-cursive)' }}
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          className="text-ivory/60 max-w-xl text-lg md:text-xl leading-relaxed text-center"
          style={{ fontFamily: 'var(--font-serif)' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}



