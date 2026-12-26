"use client";
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { weddingMoment } from '../../shared/helpers'
import SectionHeading from '../components/SectionHeading'
import OrnamentDivider from '../components/OrnamentDivider'

function calculateTimeLeft(target) {
  const now = new Date().getTime()
  const diff = (target ?? 0) - now

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true }
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
    completed: false,
  }
}

const CountdownCard = ({ value, label, index }) => (
  <motion.div
    className="countdown-card"
    initial={{ opacity: 0, y: 40, scale: 0.8 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: index * 0.15, type: 'spring' }}
    whileHover={{ y: -4, borderColor: 'rgba(201,168,76,0.38)' }}
  >
    <motion.span
      className="countdown-value gold-text"
      style={{ fontFamily: 'var(--font-serif)' }}
      key={value}
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {String(value).padStart(2, '0')}
    </motion.span>
    <span
      className="countdown-label"
      style={{ fontFamily: 'var(--font-sans)' }}
    >
      {label}
    </span>
  </motion.div>
)

/** @param {import("../../types").TemplateProps} props */
export default function CountdownSection({ weddingDate, events }) {
  const target = weddingMoment({ weddingDate, events })
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(target))

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(target))
    }, 1000)
    return () => clearInterval(timer)
  }, [target])

  const items = [
    { value: timeLeft.days, label: 'Days' },
    { value: timeLeft.hours, label: 'Hours' },
    { value: timeLeft.minutes, label: 'Minutes' },
    { value: timeLeft.seconds, label: 'Seconds' },
  ]

  return (
    <section
      id="countdown"
      className="countdown-section section-bg relative overflow-hidden pb-24 pt-36 md:pb-32 md:pt-44"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-10 md:px-8">
        <SectionHeading
          subtitle="The Countdown Begins"
          title="Save The Date"
          description="Every second brings us closer to a lifetime of love and togetherness"
        />

        <div className="countdown-grid">
          {items.map((item, i) => (
            <CountdownCard key={item.label} value={item.value} label={item.label} index={i} />
          ))}
        </div>



        <OrnamentDivider className="my-20 md:my-16" />
      </div>

      {/* Decorative rings around countdown */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-[48%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/5"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="pointer-events-none absolute left-1/2 top-[48%] h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/3"
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
      />
    </section>
  )
}



