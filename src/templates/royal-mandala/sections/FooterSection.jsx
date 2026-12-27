"use client";
import { formatDay, initial } from '../../shared/helpers'
import { motion } from 'framer-motion'

/** @param {import("../../types").TemplateProps} props */
export default function FooterSection({ brideName, groomName, weddingDate, venueCity }) {
  return (
    <footer className="relative py-32 md:py-48 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark/50 via-transparent to-transparent" />

      <div className="relative z-10 text-center px-6 md:px-8 max-w-3xl mx-auto w-full">
        {/* Animated GV Monogram */}
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, type: 'spring' }}
        >
          <motion.div
            className="inline-block"
            animate={{
              filter: [
                'drop-shadow(0 0 15px rgba(201,168,76,0.3))',
                'drop-shadow(0 0 30px rgba(201,168,76,0.6))',
                'drop-shadow(0 0 15px rgba(201,168,76,0.3))',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <span
              className="text-6xl md:text-7xl gold-text"
              style={{ fontFamily: 'var(--font-cursive)' }}
            >
              {initial(brideName)}
            </span>
            <motion.span
              className="inline-block mx-3 text-gold/85 text-2xl"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            >
              ✦
            </motion.span>
            <span
              className="text-6xl md:text-7xl gold-text"
              style={{ fontFamily: 'var(--font-cursive)' }}
            >
              {initial(groomName)}
            </span>
          </motion.div>
        </motion.div>

        {/* Thank you message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h3
            className="text-3xl md:text-4xl gold-text mb-4"
            style={{ fontFamily: 'var(--font-cursive)' }}
          >
            With Love & Gratitude
          </h3>
          <p
            className="text-ivory/80 text-lg max-w-xl mx-auto mb-2"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            We are honored by your love and presence.
            Thank you for being a part of our beautiful journey.
          </p>
          <p
            className="text-ivory/80 text-sm italic"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            &quot;Two souls with but a single thought, two hearts that beat as one.&quot;
          </p>
        </motion.div>

        {/* Lotus animation */}
        <motion.div
          className="mt-12 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <motion.svg
            width="80"
            height="50"
            viewBox="0 0 80 50"
            fill="none"
            animate={{
              filter: [
                'drop-shadow(0 0 5px rgba(201,168,76,0.2))',
                'drop-shadow(0 0 15px rgba(201,168,76,0.5))',
                'drop-shadow(0 0 5px rgba(201,168,76,0.2))',
              ],
            }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            {/* Center petal */}
            <motion.path
              d="M40 5C40 5 30 18 30 28C30 34 34 38 40 38C46 38 50 34 50 28C50 18 40 5 40 5Z"
              fill="rgba(201,168,76,0.3)"
              animate={{ d: [
                "M40 5C40 5 30 18 30 28C30 34 34 38 40 38C46 38 50 34 50 28C50 18 40 5 40 5Z",
                "M40 3C40 3 28 18 28 28C28 35 33 40 40 40C47 40 52 35 52 28C52 18 40 3 40 3Z",
                "M40 5C40 5 30 18 30 28C30 34 34 38 40 38C46 38 50 34 50 28C50 18 40 5 40 5Z",
              ]}}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Left petal */}
            <path
              d="M20 18C20 18 12 28 16 36C18 40 26 42 34 36"
              stroke="rgba(201,168,76,0.25)"
              strokeWidth="2"
              fill="rgba(201,168,76,0.1)"
            />
            {/* Right petal */}
            <path
              d="M60 18C60 18 68 28 64 36C62 40 54 42 46 36"
              stroke="rgba(201,168,76,0.25)"
              strokeWidth="2"
              fill="rgba(201,168,76,0.1)"
            />
            {/* Outer left petal */}
            <path
              d="M10 24C10 24 5 32 10 38C13 42 20 42 26 38"
              stroke="rgba(201,168,76,0.15)"
              strokeWidth="1.5"
              fill="none"
            />
            {/* Outer right petal */}
            <path
              d="M70 24C70 24 75 32 70 38C67 42 60 42 54 38"
              stroke="rgba(201,168,76,0.15)"
              strokeWidth="1.5"
              fill="none"
            />
          </motion.svg>
        </motion.div>

        {/* Soft glow ending */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <p
            className="text-ivory/20 text-sm tracking-[0.2em] uppercase"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            Made with love for {brideName} & {groomName}
          </p>
          <p
            className="text-ivory/15 text-sm mt-2"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            {[formatDay(weddingDate), venueCity].filter(Boolean).join(' · ')}
          </p>
        </motion.div>
      </div>

      {/* Bottom glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(201,168,76,0.08), transparent)',
        }}
      />
    </footer>
  )
}



