"use client";
import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import OrnamentDivider from '../components/OrnamentDivider'

/** @param {import("../../types").TemplateProps} props */
export default function FamilyBlessings({ brideName, groomName, brideParentsNames, groomParentsNames, bridePhoto, groomPhoto }) {
  const blessings = [
    {
      names: brideParentsNames || (bridePhoto && brideName),
      relation: brideParentsNames ? "Bride's Parents" : "The Bride",
      photo: bridePhoto,
      alt: brideName,
      message: brideParentsNames && `With hearts full of joy and eyes brimming with happy tears, we celebrate our daughter ${brideName}'s beautiful new chapter.`,
      icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-gold mx-auto"><path d="M12 22c4.97-4 8-9.67 8-14 0-4.42-3.58-8-8-8s-8 3.58-8 8c0 4.33 3.03 10 8 14z"/><path d="M12 22c-4.97-4-8-9.67-8-14 0-2.21 1.79-4 4-4s4 1.79 4 4"/><path d="M12 22c4.97-4 8-9.67 8-14 0-2.21-1.79-4-4-4s-4 1.79-4 4"/></svg>,
    },
    {
      names: groomParentsNames || (groomPhoto && groomName),
      relation: groomParentsNames ? "Groom's Parents" : "The Groom",
      photo: groomPhoto,
      alt: groomName,
      message: groomParentsNames && `We are blessed to welcome ${brideName} into our family. May this union with ${groomName} be filled with love, laughter, and prosperity.`,
      icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-gold mx-auto"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>,
    },
  ].filter((blessing) => blessing.names)

  if (blessings.length === 0) return null

  return (
    <section id="blessings" className="relative pt-28 pb-32 md:py-48 section-bg">
      <SectionHeading
        subtitle="With the Blessings of"
        title="Our Beloved Family"
      />

      <div className="h-[50px] md:hidden" />
      <div className="w-full max-w-5xl mx-auto px-6 md:px-8 mt-8 md:mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 lg:gap-12 justify-items-center">
          {blessings.map((blessing, i) => (
            <motion.div
              key={blessing.names}
              className="glass-card text-center relative overflow-hidden group flex flex-col items-center justify-start h-full max-w-[340px] mx-auto md:max-w-none"
              style={{ padding: 'clamp(3rem, 8vw, 4rem) clamp(2rem, 6vw, 2.5rem)' }}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2, ease: [0.4, 0, 0.2, 1] }}
              whileHover={{
                scale: 1.03,
                boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                borderColor: 'rgba(201,168,76,0.4)',
              }}
            >
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 50% 50%, rgba(201,168,76,0.05), transparent 60%)',
                }}
              />
              
              {blessing.isMemorial && (
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  animate={{
                    boxShadow: [
                      'inset 0 0 20px rgba(201,168,76,0.05)',
                      'inset 0 0 40px rgba(201,168,76,0.1)',
                      'inset 0 0 20px rgba(201,168,76,0.05)',
                    ],
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
              )}

              <div className="relative z-10 flex flex-col items-center w-full h-full">
                <motion.div 
                  className="mb-8 block mt-12"
                  animate={blessing.isMemorial ? {
                    filter: ['drop-shadow(0 0 8px rgba(201,168,76,0.3))', 'drop-shadow(0 0 20px rgba(201,168,76,0.6))', 'drop-shadow(0 0 8px rgba(201,168,76,0.3))'],
                  } : {}}
                  transition={blessing.isMemorial ? { duration: 3, repeat: Infinity } : {}}
                >
                  {blessing.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={blessing.photo} alt={blessing.alt} className="h-56 w-44 rounded-t-full border border-gold/60 object-cover" />
                  ) : blessing.icon}
                </motion.div>
                <p className="text-gold/85 text-sm tracking-[0.15em] uppercase mb-6" style={{ fontFamily: 'var(--font-sans)' }}>
                  {blessing.relation}
                </p>
                <h3 className="text-3xl lg:text-4xl gold-text mb-10 leading-snug flex-grow" style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, letterSpacing: '-0.02em' }}>
                  {blessing.names}
                </h3>
                {blessing.message && <p className="text-ivory/80 text-base leading-[1.8] italic border-t border-gold/10 pt-8 mt-auto w-full" style={{ fontFamily: 'var(--font-serif)' }}>
                  &quot;{blessing.message}&quot;
                </p>}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <OrnamentDivider className="mt-20 md:mt-24" />
    </section>
  )
}




