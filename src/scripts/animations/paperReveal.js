// ============================================================================
// src/scripts/animations/paperReveal.js
// Scroll-triggered paper sheet reveals, staggered editorial copy, and
// horizontal ink-line draws. Each element animates cleanly ONCE on scroll.
// ============================================================================

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION } from './config.js';

export function initPaperReveals() {
  // 1. Paper sheets gently slide up and settle onto the desk
  const sheets = document.querySelectorAll('[data-paper-reveal]');
  sheets.forEach((sheet) => {
    const tiltAttr = sheet.dataset.tilt;
    const fromRotate =
      tiltAttr === 'left'
        ? -MOTION.tiltSettle
        : tiltAttr === 'right'
          ? MOTION.tiltSettle
          : 0;

    gsap.from(sheet, {
      y: MOTION.distance.paperY,
      opacity: 0,
      rotation: fromRotate,
      duration: MOTION.duration.base,
      ease: MOTION.ease,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: sheet,
        start: MOTION.triggerStart,
        once: true,
      },
    });
  });

  // 2. Batched staggered text reveals (smooth and lightweight across many lines)
  const textTargets = gsap.utils.toArray('[data-text-stagger]');
  if (textTargets.length > 0) {
    gsap.set(textTargets, { opacity: 0, y: MOTION.distance.textY });

    ScrollTrigger.batch(textTargets, {
      start: MOTION.triggerStart,
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: MOTION.duration.fast + 0.15,
          ease: MOTION.easeSoft,
          stagger: MOTION.stagger,
          clearProps: 'transform,opacity',
        });
      },
    });
  }

  // 3. Horizontal ink divider lines draw smoothly left → right
  const inkLines = document.querySelectorAll('[data-ink-line]');
  inkLines.forEach((line) => {
    gsap.from(line, {
      scaleX: 0,
      transformOrigin: 'left center',
      duration: MOTION.duration.inkLine,
      ease: MOTION.ease,
      scrollTrigger: {
        trigger: line,
        start: 'top 92%',
        once: true,
      },
    });
  });
}
