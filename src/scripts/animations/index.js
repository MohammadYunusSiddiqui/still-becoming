// ============================================================================
// src/scripts/animations/index.js
// Orchestrates Preloader -> Hero Reveal -> Paper/Dark Scroll Animations ->
// Pinned Works Counter -> Edge Progress & Sound Triggers.
// ============================================================================

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { runPreloader } from './preloader.js';
import { initHeroAnimation } from './hero.js';
import { initPaperReveals } from './paperReveal.js';
import { initPhotoReveals } from './photoParallax.js';
import { initTimelineDraw } from './timelineDraw.js';
import { initWorksPin } from './worksPin.js';

export function initAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: reduce)', () => {
    const overlay = document.querySelector('[data-preloader]');
    if (overlay) overlay.style.display = 'none';
  });

  mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
    runPreloader(() => {
      initHeroAnimation();
      ScrollTrigger.refresh();
    });
    initPaperReveals();
    initPhotoReveals({ enableParallax: true });
    initTimelineDraw();
    initWorksPin();
  });

  mm.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
    runPreloader(() => {
      initHeroAnimation();
      ScrollTrigger.refresh();
    });
    initPaperReveals();
    initPhotoReveals({ enableParallax: false });
    initTimelineDraw();
    initWorksPin();
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
}
