// ============================================================================
// src/scripts/animations/hero.js
// Bold, cohesive hero entrance & scroll-scrubbed counter-drift:
// 1. Nav glides down; "STILL" / "becoming." unmask cleanly upward.
// 2. Right full-bleed portrait reveals with crisp clip-path + optical settle.
// 3. On desktop scroll, display words drift apart while portrait glides down.
// ============================================================================

import gsap from 'gsap';
import { MOTION } from './config.js';

export function initHeroAnimation({ enableParallax = true } = {}) {
  const hero = document.getElementById('cover');
  if (!hero) return;

  const titleLines = hero.querySelectorAll('.split-hero__title-inner');
  const items = hero.querySelectorAll('[data-hero-item]');
  const img = hero.querySelector('[data-hero-img]');
  const nav = document.querySelector('[data-story-nav]');

  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

  if (nav) {
    tl.from(nav, { y: -14, opacity: 0, duration: 0.55, clearProps: 'transform,opacity' }, 0);
  }

  if (titleLines.length > 0) {
    tl.from(
      titleLines,
      {
        yPercent: 112,
        skewY: 3,
        duration: 0.9,
        stagger: 0.12,
        clearProps: 'transform,opacity',
      },
      0.06
    );
  }

  if (items.length > 0) {
    tl.from(
      items,
      {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        clearProps: 'transform,opacity',
      },
      0.24
    );
  }

  if (img) {
    // Full-bleed portrait wipe + subtle optical zoom settle
    gsap.fromTo(
      img,
      { clipPath: 'inset(10% 0% 0% 0%)', scale: 1.1 },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        scale: 1,
        duration: 1.05,
        ease: 'expo.out',
        clearProps: 'clipPath,transform',
      }
    );

    if (enableParallax) {
      gsap.to(img, {
        yPercent: 8,
        scale: 1.05,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: MOTION.scrubSmoothing,
        },
      });
    }
  }

  if (enableParallax) {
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
}
