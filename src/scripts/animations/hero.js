// ============================================================================
// src/scripts/animations/hero.js
// Cinematic cover unfold entrance — runs immediately on page load.
// Animates the masked title lines, metadata, and portrait print frame.
// ============================================================================

import gsap from 'gsap';
import { MOTION } from './config.js';

export function initHeroAnimation() {
  const heroCard = document.querySelector('[data-hero-card]');
  if (!heroCard) return;

  const titleLines = heroCard.querySelectorAll('.cover-title__inner');
  const items = heroCard.querySelectorAll('[data-hero-item]');
  const photo = heroCard.querySelector('[data-hero-photo]');

  // Timeline sequences each piece gently like opening a magazine cover
  const tl = gsap.timeline({
    defaults: { ease: MOTION.ease },
  });

  if (titleLines.length > 0) {
    tl.from(titleLines, {
      yPercent: 105,
      opacity: 0,
      duration: MOTION.duration.slow,
      stagger: 0.14,
      clearProps: 'transform,opacity',
    });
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
      '-=0.68' // overlaps slightly with the title for natural flow
    );
  }

  if (photo) {
    tl.from(
      photo,
      {
        y: 26,
        opacity: 0,
        rotate: -1.6,
        duration: MOTION.duration.slow,
        clearProps: 'transform,opacity',
      },
      '-=0.82'
    );
  }
}
