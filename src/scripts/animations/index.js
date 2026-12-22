// ============================================================================
// src/scripts/animations/index.js
// Registers ScrollTrigger and coordinates all GSAP animations with
// gsap.matchMedia() for mobile tuning and reduced-motion accessibility.
// ============================================================================

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initHeroAnimation } from './hero.js';
import { initPaperReveals } from './paperReveal.js';
import { initPhotoReveals } from './photoParallax.js';
import { initTimelineDraw } from './timelineDraw.js';

export function initAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();

  // Reduced-motion users see content immediately with no sliding/parallax
  mm.add('(prefers-reduced-motion: reduce)', () => {
    const progressBar = document.querySelector('[data-reading-progress]');
    if (progressBar) progressBar.style.display = 'none';
    const spine = document.querySelector('[data-timeline-spine]');
    if (spine) gsap.set(spine, { scaleY: 1 });
  });

  // Desktop motion (full subtle paper choreography + gentle parallax)
  mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
    initHeroAnimation();
    initPaperReveals();
    initPhotoReveals({ enableParallax: true });
    initTimelineDraw();
  });

  // Mobile / tablet motion (clean paper reveals, zero heavy parallax scrub)
  mm.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
    initHeroAnimation();
    initPaperReveals();
    initPhotoReveals({ enableParallax: false });
    initTimelineDraw();
  });

  // Refresh trigger measurements after fonts finish loading
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
}
