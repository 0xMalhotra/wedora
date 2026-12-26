"use client";
import { motion } from 'framer-motion'
import { mapsLink } from '../../shared/helpers'
import SectionHeading from '../components/SectionHeading'
import OrnamentDivider from '../components/OrnamentDivider'


/** @param {import("../../types").TemplateProps} props */
export default function VenueSection({ venue, venueCity, googleMapsLink }) {
  const place = [venue, venueCity].filter(Boolean).join(', ')
  return (
    <section id="venue" className="relative py-32 md:py-48 section-bg">
      <SectionHeading
        subtitle="Where Dreams Unite"
        title="The Venue"
        description="A majestic setting for a majestic celebration"
      />

      <div className="w-full max-w-5xl mx-auto px-6 md:px-8 flex flex-col items-center">
        {/* Venue card */}
        <motion.div
          className="glass-card relative w-full max-w-2xl mx-auto overflow-visible"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Map embed */}
          <div className="relative h-[300px] md:h-[400px] w-full overflow-hidden rounded-t-3xl">
            <iframe
              src={`https://maps.google.com/maps?q=${encodeURIComponent(place)}&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'saturate(0.7) brightness(0.8) contrast(1.1)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Map of ${place}`}
              className="w-full h-full"
            />
            {/* Gold overlay */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-maroon-dark/80 via-transparent to-maroon-dark/20" />
          </div>

          {/* Venue info */}
          <div className="p-6 md:p-10 text-center overflow-visible pr-12 md:pr-20">
            <motion.div
              className="flex flex-col items-center justify-center"
              style={{ padding: '15px 10px', overflow: 'visible' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h3
                className="text-2xl sm:text-3xl md:text-5xl gold-text leading-[1.8] inline-block pl-10 overflow-visible"
                style={{ 
                  fontFamily: 'var(--font-cursive)',
                  boxDecorationBreak: 'clone',
                  WebkitBoxDecorationBreak: 'clone',
                  paddingRight: '60px',
                  marginRight: '-60px'
                }}
              >
                {venue || venueCity}{' '}
              </h3>
            </motion.div>
          </div>
        </motion.div>

        {/* Action Button - Outside Card */}
        <motion.div
          className="flex justify-center"
          style={{ marginTop: '80px' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.a
            href={mapsLink({ googleMapsLink, venue, venueCity })}
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-button inline-flex items-center gap-4 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:bounce-gentle transition-transform duration-300">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="text-lg">Open in Google Maps</span>
          </motion.a>
        </motion.div>
      </div>

      <OrnamentDivider className="mt-20" />
    </section>
  )
}



