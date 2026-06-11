"use client";
import { useEffect } from 'react';

export default function TextRevealAnimations() {
  useEffect(() => {
    // Wait a brief moment to allow the DOM to render and other animations (like Envelope) to set up
    const timeoutId = setTimeout(() => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('global-text-reveal-active');
            // Unobserve after revealing to keep the element visible
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
      });

      // Target all headings and paragraphs in the document
      // We exclude elements that might already have framer-motion styles (they usually have inline styles for opacity/transform)
      const elements = document.querySelectorAll('h1, h2, h3, h4, p');
      
      elements.forEach((el) => {
        const element = el as HTMLElement;
        // Skip elements that already have inline animation styles (framer-motion, etc) or are hidden
        if (element.style.opacity || element.style.transform || element.closest('.envelope-wrapper-element')) {
          return;
        }

        element.classList.add('global-text-reveal');
        observer.observe(element);
      });
    }, 500); // 500ms delay ensures we don't interfere with initial load too aggressively

    return () => clearTimeout(timeoutId);
  }, []);

  return null;
}
