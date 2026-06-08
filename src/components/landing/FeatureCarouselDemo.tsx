"use client";

import React from 'react';
import { HeroSection } from '@/components/ui/feature-carousel';

export default function FeatureCarouselDemo() {
  const images = [
    {
      src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=900&auto=format&fit=crop&q=60',
      alt: 'Wedding rings and hands',
    },
    {
      src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=900&auto=format&fit=crop&q=60',
      alt: 'Wedding couple portrait',
    },
    {
      src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=900&auto=format&fit=crop&q=60',
      alt: 'Beautiful wedding decoration',
    },
    {
      src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=900&auto=format&fit=crop&q=60',
      alt: 'Wedding cake',
    },
    {
      src: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=900&auto=format&fit=crop&q=60',
      alt: 'Wedding dress',
    },
  ];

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
        images={images}
      />
    </div>
  );
}
