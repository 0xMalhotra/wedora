"use client";

import React from 'react';
import { HeroSection } from '@/components/ui/feature-carousel';
import { getActiveTemplates } from '@/templates/registry';

export default function FeatureCarouselDemo() {
  const templates = getActiveTemplates();
  
  const themeColors = templates.map((template) => ({
    color: template.themeColor,
    alt: template.name,
  }));

  const title = (
    <>
      Showcase Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-yellow-600">Love Story </span> Beautifully
    </>
  );

  return (
    <div className="w-full">
      <HeroSection
        title={title}
        subtitle="Bring your wedding memories to life with stunning interactive galleries included in every digital invitation."
        themeColors={themeColors}
      />
    </div>
  );
}
