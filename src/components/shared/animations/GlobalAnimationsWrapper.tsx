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
  // Lumina and Heritage have their own animations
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
