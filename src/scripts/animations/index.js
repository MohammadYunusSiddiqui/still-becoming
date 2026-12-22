// ============================================================================
// src/scripts/animations/index.js
// Registers ScrollTrigger and initializes all GSAP animations cleanly across
// desktop & mobile while still respecting prefers-reduced-motion.
// ============================================================================

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initHeroAnimation } from './hero.js';
import { initPaperReveals } from './paperReveal.js';
import { initPhotoReveals } from './photoParallax.js';
import { initTimelineDraw } from './timelineDraw.js';
import { initKineticMotion } from './kineticMotion.js';

export function initAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();

  // Accessibility guard for users who explicitly disabled system animations
  mm.add('(prefers-reduced-motion: reduce)', () => {
    const progressBar = document.querySelector('[data-reading-progress]');
    if (progressBar) progressBar.style.display = 'none';
    const spine = document.querySelector('[data-timeline-spine]');
    if (spine) gsap.set(spine, { scaleY: 1 });
    const carriage = document.querySelector('[data-timeline-carriage]');
    if (carriage) carriage.style.display = 'none';
  });

  // Desktop: full kinetic choreography + parallax + ribbons + dials + servo carriage
  mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
    initHeroAnimation();
    initPaperReveals();
    initPhotoReveals({ enableParallax: true });
    initTimelineDraw();
    initKineticMotion();
  });

  // Mobile/Tablet: crisp reveals + ribbons + dials + servo carriage (lightweight!)
  mm.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
    initHeroAnimation();
    initPaperReveals();
    initPhotoReveals({ enableParallax: false });
    initTimelineDraw();
    initKineticMotion();
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
}
