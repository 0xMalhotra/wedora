"use client";
import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import OrnamentDivider from '../components/OrnamentDivider'

export default function InvitationSection({ brideName = "Priya", groomName = "Rahul" }) {
  return (
    <section id="invitation" className="relative py-32 md:py-48 section-bg overflow-hidden">
      <SectionHeading
        title="Our Invitation"
      />

      <div className="w-full max-w-4xl mx-auto px-6 md:px-8 flex flex-col items-center">
        {/* Simplified Invitation Section - Just Download Button */}
        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.a
            href="/invitepdf/invitation.pdf"
            download={`${brideName}_${groomName}_Wedding_Invite.pdf`}
            className="luxury-button inline-flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:translate-y-1 transition-transform duration-300">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span className="text-sm tracking-widest">Download Full Invitation (PDF)</span>
          </motion.a>
        </motion.div>
      </div>

      <OrnamentDivider className="mt-20" />
    </section>
  )
}



