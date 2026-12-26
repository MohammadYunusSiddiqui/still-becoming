// ============================================================================
// src/scripts/animations/hero.js
// Refined non-blocking hero entrance:
// 1. "STILL" -> "becoming." -> subtitle -> portrait mask reveal -> supporting text
// 2. Subtle desktop-only portrait parallax (disabled on mobile)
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
    tl.from(nav, { y: -12, opacity: 0, duration: 0.55, clearProps: 'transform,opacity' }, 0);
  }

  if (titleLines.length > 0) {
    tl.from(
      titleLines,
      {
        yPercent: 105,
        duration: 0.78,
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
        y: 16,
        opacity: 0,
        duration: 0.58,
        stagger: 0.06,
        clearProps: 'transform,opacity',
      },
      0.22
    );
  }

  if (img) {
    // Mask reveal on hero portrait — image stays cleanly positioned even if JS stops
    gsap.fromTo(
      img,
      { clipPath: 'inset(6% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 0.9,
        ease: 'expo.out',
        clearProps: 'clipPath',
      }
    );

    if (enableParallax) {
      gsap.to(img, {
        yPercent: 6,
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
