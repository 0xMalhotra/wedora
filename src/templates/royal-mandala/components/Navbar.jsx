"use client";
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import MusicToggle from './MusicToggle'

const MENU_ITEMS = [
  { id: 'hero', label: 'Home' },

  { id: 'event', label: 'Details' },
  { id: 'venue', label: 'Venue' },

  { id: 'rsvp', label: 'RSVP' },
]

export default function Navbar({ activeSection, onNavigate }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'circOut' }}
        className="fixed left-0 right-0 top-4 z-[100] px-4 pointer-events-none md:top-5 flex justify-center w-full"
      >
        <div className="site-nav-shell pointer-events-auto mx-auto">
          {/* Luxury Crest Monogram */}
          <motion.div 
            className="site-nav-brand group cursor-pointer flex items-center justify-center"
            whileHover={{ scale: 1.02 }}
            onClick={() => {
              onNavigate('hero')
              setIsMobileMenuOpen(false)
            }}
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-maroon-dark/50 transition-colors group-hover:border-gold/70 group-hover:bg-maroon-dark/80">
              <div className="absolute inset-[2px] rounded-full border-[0.5px] border-gold/20 border-dashed" />
              <span 
                className="gold-text relative z-10 pt-1 text-[16px] leading-none"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}
              >
                VG
              </span>
            </div>
          </motion.div>

          {/* Desktop Menu Items */}
          <div className="hidden items-center justify-center gap-8 lg:flex">
            {MENU_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`group relative whitespace-nowrap px-1 py-2 font-serif text-[12px] uppercase tracking-[0.15em] transition-all duration-500 ${
                  activeSection === item.id 
                    ? 'text-gold drop-shadow-[0_0_8px_rgba(201,168,76,0.4)]' 
                    : 'text-ivory/60 hover:text-gold hover:drop-shadow-[0_0_6px_rgba(201,168,76,0.3)]'
                }`}
              >
                {item.label}
                <motion.div 
                  className="absolute bottom-1 left-0 right-0 h-[0.5px] origin-center bg-gradient-to-r from-transparent via-gold to-transparent opacity-70"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: activeSection === item.id ? 1 : 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                />
                <div className="absolute bottom-1 left-0 right-0 h-[0.5px] scale-x-0 origin-center bg-gradient-to-r from-transparent via-gold/50 to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              </button>
            ))}
          </div>

          {/* Right Controls (Music & Mobile Menu Toggle) */}
          <div className="site-nav-mark flex items-center gap-2 md:gap-3">
            <MusicToggle />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden relative flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 bg-black/20 text-gold/80 transition-all duration-500 hover:border-gold/60 hover:bg-gold/10 hover:text-gold"
              aria-label="Toggle Mobile Menu"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Full Screen Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(20px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-maroon-dark/95 lg:hidden"
          >
            {/* Ambient Background Elements inside menu */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.1),transparent_70%)] pointer-events-none" />
            
            <div className="flex flex-col items-center gap-8 relative z-10">
              {MENU_ITEMS.map((item, i) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                  onClick={() => {
                    onNavigate(item.id)
                    setIsMobileMenuOpen(false)
                  }}
                  className={`text-2xl font-serif tracking-[0.2em] uppercase transition-colors duration-300 ${
                    activeSection === item.id 
                      ? 'gold-text drop-shadow-[0_0_10px_rgba(201,168,76,0.5)]' 
                      : 'text-ivory/70 hover:text-gold'
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
            
            <motion.div 
              className="absolute bottom-12 flex flex-col items-center gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
            >
              <div className="h-10 w-px bg-gradient-to-b from-gold/50 to-transparent" />
              <span className="font-display text-3xl gold-text">VG</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}



