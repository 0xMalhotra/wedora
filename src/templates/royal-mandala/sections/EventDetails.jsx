"use client";
import { motion } from 'framer-motion'
import { findWeddingEvent, formatDay, weddingMoment } from '../../shared/helpers'
import SectionHeading from '../components/SectionHeading'
import OrnamentDivider from '../components/OrnamentDivider'

const buildDetails = ({ weddingDate, venue, venueCity, time }) => [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <text x="12" y="18" textAnchor="middle" fill="currentColor" fontSize="8" fontWeight="bold" stroke="none">{formatDay(weddingDate, { day: 'numeric' })}</text>
      </svg>
    ),
    title: 'Date',
    primary: formatDay(weddingDate, { day: 'numeric', month: 'short', year: 'numeric' }),
    secondary: formatDay(weddingDate, { weekday: 'long' }),
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: 'Time',
    primary: time,
    secondary: 'Indian Standard Time',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    title: 'Venue',
    primary: venue || venueCity,
    secondary: venue ? venueCity : '',
  },
].filter((detail) => detail.primary)

/** @param {import("../../types").TemplateProps} props */
export default function EventDetails({ brideName, groomName, weddingDate, venue, venueCity, events }) {
  const time = findWeddingEvent(events)?.time
  const eventDetails = buildDetails({ weddingDate, venue, venueCity, time })
  const start = weddingMoment({ weddingDate, events })

  const generateCalendarUrl = () => {
    const stamp = (ms) => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, '')
    const startDate = stamp(start ?? Date.now())
    const endDate = stamp((start ?? Date.now()) + 4 * 3600000)
    const title = encodeURIComponent(`${brideName} & ${groomName} - Wedding Ceremony`)
    const location = encodeURIComponent([venue, venueCity].filter(Boolean).join(', '))
    const details = encodeURIComponent(`Wedding Ceremony of ${brideName} & ${groomName}. You are cordially invited to celebrate this joyous occasion.`)

    return `https://www.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startDate}/${endDate}&details=${details}&location=${location}&sf=true&output=xml`
  }

  return (
    <section id="event" className="relative py-24 md:py-36 section-bg overflow-hidden">
      <div className="relative z-10 flex flex-col items-center">

        <SectionHeading
          subtitle="Celebration Details"
          title="The Grand Affair"
        />

        <motion.div 
          className="w-full max-w-4xl mx-auto px-6 md:px-8" style={{ marginTop: '40px' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 justify-items-center">
            {eventDetails.map((detail, i) => (
              <motion.div
                key={detail.title}
                className="luxury-card rounded-3xl pt-20 pb-12 px-10 group w-full max-w-[340px] mx-auto flex flex-col items-center justify-start h-full"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
              >
                <div className="relative z-10 flex flex-col items-center text-center gap-10">
                  <div className="relative flex-shrink-0 mb-4" style={{ marginTop: '20px' }}>
                    {/* Ornamental Support for Icon */}
                    <div className="absolute inset-0 -m-3 border border-gold/15 rounded-full animate-spin-slow opacity-60" />
                    <motion.div
                      className="w-16 h-16 rounded-full flex items-center justify-center relative bg-gold/10 border border-gold/30 shadow-[0_0_20px_rgba(201,168,76,0.15)]"
                      whileHover={{ scale: 1.1, borderColor: 'rgba(201,168,76,0.5)' }}
                    >
                      <div className="scale-90 text-gold group-hover:text-gold transition-colors filter drop-shadow-[0_0_6px_rgba(201,168,76,0.4)]">
                        {detail.icon}
                      </div>
                    </motion.div>
                  </div>

                  <div className="flex flex-col items-center" style={{ marginTop: '-10px' }}>
                    <p className="text-base tracking-[0.45em] uppercase text-gold/50 font-sans mb-4 pl-[0.45em]">
                      {detail.title}
                    </p>
                    
                    {/* Subtle Card Divider */}
                    <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent mb-6" />

                    <h3 className="text-3xl md:text-4xl gold-text font-serif font-bold tracking-tight mb-1">
                      {detail.primary}
                    </h3>
                    {detail.primarySub && (
                      <p className="text-lg md:text-xl gold-text font-serif italic tracking-wide mb-2" style={{ whiteSpace: 'nowrap' }}>
                        {detail.primarySub}
                      </p>
                    )}
                    <p className="text-sm md:text-base text-ivory/50 font-serif italic tracking-wide leading-relaxed">
                      {detail.secondary}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Add to Calendar Button Section */}
          <motion.div
            className="text-center mt-16 md:mt-24"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex flex-col items-center gap-8">
              <div className="ornamental-line-gold max-w-[160px] opacity-40" />
              <motion.a
                href={generateCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="luxury-button inline-flex items-center gap-4 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:rotate-12 transition-transform duration-300">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span>Add to Calendar</span>
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <OrnamentDivider className="mt-24 md:mt-32" />
    </section>
  )
}



