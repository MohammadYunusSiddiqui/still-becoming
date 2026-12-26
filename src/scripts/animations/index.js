// ============================================================================
// src/scripts/animations/index.js
// Orchestrates all GSAP animations immediately without blocking content behind
// any artificial preloader delay. Uses gsap.matchMedia() for clean setup,
// mobile tuning, reduced-motion safety, and proper cleanup.
// ============================================================================

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initHeroAnimation } from './hero.js';
import { initPaperReveals } from './paperReveal.js';
import { initPhotoReveals } from './photoParallax.js';
import { initTimelineDraw } from './timelineDraw.js';
import { initWorksPin } from './worksPin.js';

let activeCleanup = null;

export function initAnimations() {
  if (typeof activeCleanup === 'function') {
    activeCleanup();
    activeCleanup = null;
  }

  gsap.registerPlugin(ScrollTrigger);

  // IntersectionObserver works independently of reduced-motion preference
  const stopWorksObserver = initWorksPin();

  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: reduce)', () => {
    const spine = document.querySelector('[data-journey-spine]');
    if (spine) gsap.set(spine, { scaleY: 1 });
    initTimelineDraw({ reduced: true });
  });

  mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
    initHeroAnimation({ enableParallax: true });
    initPaperReveals();
    initPhotoReveals({ enableParallax: true });
    initTimelineDraw({ reduced: false });
  });

  mm.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
    initHeroAnimation({ enableParallax: false });
    initPaperReveals();
    initPhotoReveals({ enableParallax: false });
    initTimelineDraw({ reduced: false });
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }

  activeCleanup = () => {
    mm.revert();
    if (typeof stopWorksObserver === 'function') stopWorksObserver();
  };
}
