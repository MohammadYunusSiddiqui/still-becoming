// ============================================================================
// src/scripts/animations/hero.js
// Mechanical cover boot sequence — corner L-brackets clamp inward, masked
// serif headline rises smoothly, and the real studio portrait snaps into view.
// ============================================================================

import gsap from 'gsap';
import { MOTION } from './config.js';

export function initHeroAnimation() {
  const heroCard = document.querySelector('[data-hero-card]');
  if (!heroCard) return;

  const titleLines = heroCard.querySelectorAll('.cover-title__inner');
  const items = heroCard.querySelectorAll('[data-hero-item]');
  const photo = heroCard.querySelector('[data-hero-photo]');
  const corners = heroCard.querySelectorAll(':scope > .reticle-corner');

  const tl = gsap.timeline({
    defaults: { ease: MOTION.ease },
  });

  if (corners.length > 0) {
    tl.from(corners, {
      scale: 0,
      opacity: 0,
      duration: 0.55,
      ease: MOTION.easeSnap,
      stagger: 0.06,
      clearProps: 'transform,opacity',
    });
  }

  if (titleLines.length > 0) {
    tl.from(
      titleLines,
      {
        yPercent: 112,
        opacity: 0,
        duration: MOTION.duration.slow,
        stagger: 0.14,
        clearProps: 'transform,opacity',
      },
      '-=0.35'
    );
  }

  if (items.length > 0) {
    tl.from(
      items,
      {
        y: MOTION.distance.heroItemY,
        opacity: 0,
        duration: MOTION.duration.base,
        stagger: 0.08,
        clearProps: 'transform,opacity',
      },
      '-=0.68'
    );
  }

  if (photo) {
    tl.from(
      photo,
      {
        x: 34,
        y: 22,
        scale: 0.94,
        opacity: 0,
        duration: MOTION.duration.slow,
        ease: MOTION.easeSnap,
        clearProps: 'transform,opacity',
      },
      '-=0.82'
    );
  }
}
