"use client";
import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import OrnamentDivider from '../components/OrnamentDivider'

const MAPS_URL = 'https://www.google.com/maps/place/Raj+Mahal/@29.3072279,76.357378,17z/data=!3m1!4b1!4m9!3m8!1s0x391205d6e4f1706b:0x6da97bec7f8be34f!5m2!4m1!1i2!8m2!3d29.3072279!4d76.3599529!16s%2Fg%2F1tfpsnm4?entry=ttu&g_ep=EgoyMDI2MDUxMS4wIKXMDSoASAFQAw%3D%3D'

const MAPS_EMBED_URL = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3487.0!2d76.357378!3d29.3072279!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391205d6e4f1706b%3A0x6da97bec7f8be34f!2sRaj%20Mahal!5e0!3m2!1sen!2sin!4v1'

export default function VenueSection() {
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
              src={MAPS_EMBED_URL}
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'saturate(0.7) brightness(0.8) contrast(1.1)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Raj Mahal Venue Location"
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
                Raj Mahal{' '}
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
            href={MAPS_URL}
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



