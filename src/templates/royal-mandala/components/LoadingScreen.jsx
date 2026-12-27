"use client";
import { motion } from 'framer-motion'

export default function LoadingScreen({ brideName = "Priya", groomName = "Rahul" }) {
  return (
    <motion.div
      className="loading-screen"
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Radial glow rings — centered behind monogram */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[1, 2, 3].map((ring) => (
          <motion.div
            key={ring}
            className="absolute rounded-full border border-gold/15"
            style={{
              width: `${ring * 100}px`,
              height: `${ring * 100}px`,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.2, 0.08, 0.2],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: ring * 0.4,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Main content — properly spaced flex column */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-6">
        {/* Lotus symbol — ABOVE the monogram, not overlapping */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.2, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          <svg width="48" height="32" viewBox="0 0 60 40" fill="none">
            <path
              d="M30 5C30 5 20 15 20 25C20 30 24 35 30 35C36 35 40 30 40 25C40 15 30 5 30 5Z"
              fill="rgba(201,168,76,0.5)"
            />
            <path
              d="M15 15C15 15 10 22 12 28C14 34 20 35 25 32"
              stroke="rgba(201,168,76,0.4)"
              strokeWidth="1.5"
              fill="none"
            />
            <path
              d="M45 15C45 15 50 22 48 28C46 34 40 35 35 32"
              stroke="rgba(201,168,76,0.4)"
              strokeWidth="1.5"
              fill="none"
            />
          </svg>
        </motion.div>

        {/* Bride & Groom Monogram — with generous spacing */}
        <motion.div
          className="flex flex-row items-center justify-center gap-2 md:gap-4"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{
            scale: 1,
            opacity: 1,
            filter: [
              'drop-shadow(0 0 20px rgba(201,168,76,0.4))',
              'drop-shadow(0 0 40px rgba(201,168,76,0.8))',
              'drop-shadow(0 0 20px rgba(201,168,76,0.4))',
            ],
          }}
          transition={{
            scale: { duration: 1, ease: [0.4, 0, 0.2, 1] },
            opacity: { duration: 1 },
            filter: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <span className="loading-initials gold-text">{groomName}</span>
          <motion.span
            className="text-gold/85"
            style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          >
            ✦
          </motion.span>
          <span className="loading-initials gold-text">{brideName}</span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          className="text-gold/85 text-sm tracking-[0.15em] uppercase"
          style={{ fontFamily: 'var(--font-sans)' }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          A Royal Celebration
        </motion.p>

        {/* Loading bar */}
        <motion.div
          className="h-[2px] rounded-full overflow-hidden"
          style={{ width: '120px', background: 'rgba(201,168,76,0.1)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{
              background: 'linear-gradient(90deg, var(--color-gold-dark), var(--color-gold), var(--color-gold-light))',
            }}
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 2.5, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
          />
        </motion.div>
      </div>

      {/* Floating sparkles — well spread out */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-gold/30"
          style={{
            // eslint-disable-next-line react-hooks/purity
            left: `${15 + Math.random() * 70}%`,
            // eslint-disable-next-line react-hooks/purity
            top: `${15 + Math.random() * 70}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            delay: i * 0.4,
            ease: 'easeInOut',
          }}
        />
      ))}
    </motion.div>
  )
}



