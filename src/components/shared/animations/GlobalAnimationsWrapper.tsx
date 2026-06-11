"use client";
import React from 'react';
import ScrollProgress from './ScrollProgress';
import MouseGlow from './MouseGlow';
import DynamicParticles from './DynamicParticles';
import TextRevealAnimations from './TextRevealAnimations';
import { getTemplateBySlug } from '@/templates/registry';

interface GlobalAnimationsWrapperProps {
  children: React.ReactNode;
  slug: string;
}

export default function GlobalAnimationsWrapper({ children, slug }: GlobalAnimationsWrapperProps) {
  // Framer templates handle their own animations, so we skip adding global ones to them
  if (slug === "punya-framer" || slug === "framer-premium") {
    return <>{children}</>;
  }

  const template = getTemplateBySlug(slug);
  const categories = template?.categories || [];

  return (
    <>
      <ScrollProgress />
      <MouseGlow />
      <DynamicParticles categories={categories} />
      <TextRevealAnimations />
      {children}
    </>
  );
}
