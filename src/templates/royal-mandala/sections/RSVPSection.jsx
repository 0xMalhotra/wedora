"use client";
import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import OrnamentDivider from '../components/OrnamentDivider'

export default function RSVPSection() {
  return (
    <section id="rsvp" className="relative py-32 md:py-48 section-bg">
      <SectionHeading
        subtitle="R.S.V.P"
        title="Sheoran Family"
      />
      
      <OrnamentDivider className="mt-20" />
    </section>
  )
}



