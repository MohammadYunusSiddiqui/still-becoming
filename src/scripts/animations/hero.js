// ============================================================================
// src/scripts/animations/hero.js
// Split-screen hero reveal + kinetic scroll-linked headline scatter & zoom.
// ============================================================================

import gsap from 'gsap';
import { MOTION } from './config.js';

export function initHeroAnimation() {
  const hero = document.getElementById('cover');
  if (!hero) return;

  const titleLines = hero.querySelectorAll('.split-hero__title-inner');
  const items = hero.querySelectorAll('[data-hero-item]');
  const img = hero.querySelector('[data-hero-img]');

  // Immediate crisp entrance timeline
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

  if (titleLines.length > 0) {
    tl.from(titleLines, {
      yPercent: 108,
      duration: 0.9,
      stagger: 0.1,
      clearProps: 'transform,opacity',
    });
  }

  if (items.length > 0) {
    tl.from(
      items,
      {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        clearProps: 'transform,opacity',
      },
      '-=0.65'
    );
  }

  if (img) {
    gsap.fromTo(
      img,
      { scale: 1.1 },
      {
        scale: 1,
        duration: 1.05,
        ease: 'expo.out',
      }
    );

    // Subtle continuous scroll-linked zoom & drift on portrait column
    gsap.to(img, {
      yPercent: 10,
      scale: 1.06,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: MOTION.scrubSmoothing,
      },
    });
  }

  // Kinetic scattered display words drift gently apart on scroll (Nothin'-inspired!)
  hero.querySelectorAll('[data-kinetic-x]').forEach((el) => {
    const shift = Number(el.dataset.kineticX) || 0;
    gsap.to(el, {
      x: shift,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.45,
      },
    });
  });
}
