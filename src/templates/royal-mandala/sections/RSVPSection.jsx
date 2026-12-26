"use client";
import { rsvpLink } from '../../shared/helpers'
import { RsvpButton } from '../../shared/Interactive'
import SectionHeading from '../components/SectionHeading'
import OrnamentDivider from '../components/OrnamentDivider'

/** @param {import("../../types").TemplateProps} props */
export default function RSVPSection(invite) {
  if (!invite.isPreview && !rsvpLink(invite)) return null
  return (
    <section id="rsvp" className="relative py-32 md:py-48 section-bg">
      <SectionHeading
        subtitle="R.S.V.P"
        title="Will You Join Us?"
      />
      <div className="mt-12 flex justify-center">
        <RsvpButton invite={invite} className="luxury-button inline-flex items-center" />
      </div>
      
      <OrnamentDivider className="mt-20" />
    </section>
  )
}



