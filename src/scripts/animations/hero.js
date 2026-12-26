// ============================================================================
// src/scripts/animations/hero.js
// Bold per-character masked entrance + scroll-scrubbed counter-drift.
// ============================================================================

import gsap from 'gsap';
import { MOTION } from './config.js';

export function initHeroAnimation({ enableParallax = true } = {}) {
  const hero = document.getElementById('cover');
  if (!hero) return;

  const chars = hero.querySelectorAll('.split-char');
  const items = hero.querySelectorAll('[data-hero-item]');
  const img = hero.querySelector('[data-hero-img]');
  const nav = document.querySelector('[data-story-nav]');

  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

  if (nav) {
    tl.from(nav, { y: -16, opacity: 0, duration: 0.55, clearProps: 'transform,opacity' }, 0);
  }

  if (chars.length > 0) {
    tl.from(
      chars,
      {
        yPercent: 118,
        rotate: 6,
        opacity: 0,
        duration: 0.85,
        stagger: 0.045,
        clearProps: 'transform,opacity',
      },
      0.05
    );
  }

  if (items.length > 0) {
    tl.from(
      items,
      {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.075,
        clearProps: 'transform,opacity',
      },
      0.28
    );
  }

  if (img) {
    gsap.fromTo(
      img,
      { clipPath: 'inset(12% 0% 0% 0%)', opacity: 0.35 },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        opacity: 1,
        duration: 1.0,
        ease: 'expo.out',
        clearProps: 'clipPath,opacity',
      }
    );

    if (enableParallax) {
      gsap.to(hero.querySelector('.split-hero__media') || img, {
        yPercent: 9,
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
          scrub: 0.4,
        },
      });
    });
  }
}
