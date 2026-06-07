"use client";
import { motion } from 'framer-motion'

export default function NavigationDock({ sections, activeSection, onNavigate }) {
  return (
    <motion.nav
      className="nav-dock"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      aria-label="Section navigation"
    >
      {sections.map((section) => (
        <motion.button
          key={section.id}
          className={`nav-dot ${activeSection === section.id ? 'active' : ''}`}
          onClick={() => onNavigate(section.id)}
          whileHover={{ scale: 1.3 }}
          whileTap={{ scale: 0.9 }}
          title={section.label}
          aria-label={`Navigate to ${section.label}`}
        />
      ))}
    </motion.nav>
  )
}

