"use client";
import { motion } from 'framer-motion'

export default function OrnamentDivider({ className = '' }) {
  return (
    <div className={`ornament-divider ${className}`}>
      <motion.div
        className="ornament-line"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: 'easeOut' }}
        style={{ transformOrigin: 'right' }}
      />
      <motion.svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        initial={{ scale: 0, rotate: -180 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3, type: 'spring' }}
      >
        {/* Lotus mandala */}
        <circle cx="14" cy="14" r="3" fill="rgba(201,168,76,0.6)" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <ellipse
            key={angle}
            cx="14"
            cy="7"
            rx="3"
            ry="6"
            fill="rgba(201,168,76,0.3)"
            transform={`rotate(${angle} 14 14)`}
          />
        ))}
      </motion.svg>
      <motion.div
        className="ornament-line"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: 'easeOut' }}
        style={{ transformOrigin: 'left' }}
      />
    </div>
  )
}

