"use client";
import { motion } from 'framer-motion'
import { formatDay } from '../../shared/helpers'
import SectionHeading from '../components/SectionHeading'

/** Every function the family added: Haldi, Sangeet, Reception and so on.
 * @param {import("../../types").TemplateProps} props */
export default function FunctionsSection({ events }) {
  if (!events?.length) return null
  return (
    <section id="functions" className="relative pt-28 pb-24 md:py-40 section-bg">
      <SectionHeading subtitle="Join us for" title="The Celebrations" />
      <div className="mx-auto grid w-full max-w-4xl gap-6 px-6 md:grid-cols-2">
        {events.map((event, i) => (
          <motion.div
            key={i}
            className="glass-card text-center"
            style={{ padding: '2.25rem 1.5rem' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: (i % 2) * 0.1 }}
          >
            <h3 className="gold-text text-3xl leading-snug" style={{ fontFamily: 'var(--font-serif)', fontWeight: 700 }}>{event.name}</h3>
            <div className="mx-auto my-4 h-px w-16 bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
            <p className="text-lg text-ivory">{[formatDay(event.date, { weekday: 'short', day: 'numeric', month: 'long' }), event.time].filter(Boolean).join(', ')}</p>
            {event.venue && <p className="mt-1 text-base text-ivory/80">{event.venue}</p>}
            {event.dresscode && <p className="mt-2 text-base italic text-ivory/80">Wear: {event.dresscode}</p>}
          </motion.div>
        ))}
      </div>
    </section>
  )
}
