// ============================================================================
// src/scripts/animations/photoParallax.js
// Matte print-curtain reveal on all photo mounts + gentle desktop parallax.
// Uses GPU-friendly clip-path and transform only.
// ============================================================================

import gsap from 'gsap';
import { MOTION } from './config.js';

export function initPhotoReveals({ enableParallax = true } = {}) {
  const frames = document.querySelectorAll('[data-photo-frame]');

  frames.forEach((frame) => {
    // Skip cover frame inside hero since hero.js already animates its entrance
    const isHeroPhoto = Boolean(frame.closest('[data-hero-photo]'));
    const viewport = frame.querySelector('.photo-mount__viewport');

    if (viewport && !isHeroPhoto) {
      gsap.from(viewport, {
        clipPath: 'inset(10% 0% 0% 0%)',
        opacity: 0,
        duration: MOTION.duration.slow,
        ease: MOTION.ease,
        clearProps: 'clipPath,opacity',
        scrollTrigger: {
          trigger: frame,
          start: MOTION.triggerStart,
          once: true,
        },
      });
    }

    // Subtle vertical parallax on desktop only (keeps mobile calm & fast)
    if (enableParallax && frame.hasAttribute('data-parallax')) {
      gsap.fromTo(
        frame,
        { yPercent: MOTION.parallaxShift / 2 },
        {
          yPercent: -MOTION.parallaxShift / 2,
          ease: 'none',
          scrollTrigger: {
            trigger: frame,
            start: 'top bottom',
            end: 'bottom top',
            scrub: MOTION.scrubSmoothing,
          },
        }
      );

      // Extra inner photo glide when a real <img> is present
      const img = frame.querySelector('[data-parallax-img]');
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.08, yPercent: -3 },
          {
            scale: 1.08,
            yPercent: 3,
            ease: 'none',
            scrollTrigger: {
              trigger: frame,
              start: 'top bottom',
              end: 'bottom top',
              scrub: MOTION.scrubSmoothing,
            },
          }
        );
      }
    }
  });
}
