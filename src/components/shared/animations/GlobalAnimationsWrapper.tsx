"use client";
import React from 'react';
import MouseGlow from './MouseGlow';
import DynamicParticles from './DynamicParticles';
import TextRevealAnimations from './TextRevealAnimations';
import { isAtelier } from '@/templates/atelier/themes';
import { getTemplateBySlug } from '@/templates/registry';

interface GlobalAnimationsWrapperProps {
  children: React.ReactNode;
  slug: string;
}

export default function GlobalAnimationsWrapper({ children, slug }: GlobalAnimationsWrapperProps) {
  // These bring their own animations
  if (slug === "shaadi-highway" || slug === "saat-phere" || slug === "radha-krishna" || slug === "punya-framer" || slug === "framer-premium" || isAtelier(slug)) {
    return <>{children}</>;
  }

  const template = getTemplateBySlug(slug);
  const categories = template?.categories || [];

  return (
    <>
      <MouseGlow />
      <DynamicParticles look={categories.includes("Floral") || categories.includes("Nature") ? "petal" : "dust"} />
      <TextRevealAnimations />
      {children}
    </>
  );
}
