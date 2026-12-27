"use client";
import { motion } from 'framer-motion'

export default function CraftedBySection() {
  return (
    <section className="relative pt-12 pb-[150px] flex flex-col items-center justify-center">
      <div className="max-w-xl mx-auto px-6 text-center">
        <motion.p 
          className="text-[14px] sm:text-sm tracking-[0.25em] uppercase font-sans text-white/90 font-bold"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Crafted by MRM Printers · Gohana Road, Jind · 9416235381
        </motion.p>
      </div>
    </section>
  )
}



