// ============================================================================
// src/scripts/animations/kineticMotion.js
// Continuous scroll-scrubbed mechanical motion so scrolling UP or DOWN
// visibly moves the portfolio:
// 1. Horizontal kinetic ticker ribbons sliding left/right with scroll
// 2. Precision chapter servo-dial SVGs rotating with scroll depth
// ============================================================================

import gsap from 'gsap';

export function initKineticMotion() {
  // 1. Scroll-scrubbed kinetic marquee ribbons
  const ribbons = document.querySelectorAll('[data-kinetic-ribbon]');
  ribbons.forEach((track) => {
    const dir = track.dataset.kineticRibbon === 'right' ? 1 : -1;
    gsap.fromTo(
      track,
      { xPercent: dir === -1 ? 0 : -24 },
      {
        xPercent: dir === -1 ? -24 : 0,
        ease: 'none',
        scrollTrigger: {
          trigger: track.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.45,
        },
      }
    );
  });

  // 2. Precision servo degree dials spin smoothly as each chapter scrolls past
  const dials = document.querySelectorAll('[data-servo-dial]');
  dials.forEach((dial, idx) => {
    gsap.fromTo(
      dial,
      { rotation: 0 },
      {
        rotation: idx % 2 === 0 ? 180 : -180,
        ease: 'none',
        scrollTrigger: {
          trigger: dial.closest('section') || dial,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5,
        },
      }
    );
  });
}
