// ============================================================================
// src/scripts/animations/photoParallax.js
// Varied shutter reveals (shutter-left / shutter-up / zoom) + gentle GPU parallax.
// ============================================================================

import gsap from 'gsap';
import { MOTION } from './config.js';

export function initPhotoReveals({ enableParallax = true } = {}) {
  const frames = document.querySelectorAll('[data-photo-frame]');

  frames.forEach((frame) => {
    const isHeroPhoto = Boolean(frame.closest('[data-hero-photo]'));
    const viewport = frame.querySelector('.photo-mount__viewport');
    const animType = frame.dataset.anim || 'shutter-up';

    if (viewport && !isHeroPhoto) {
      const fromVars =
        animType === 'shutter-left'
          ? { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0 }
          : animType === 'zoom'
            ? { scale: 0.9, opacity: 0 }
            : { clipPath: 'inset(18% 0% 18% 0%)', opacity: 0 };

      gsap.from(viewport, {
        ...fromVars,
        duration: MOTION.duration.slow,
        ease: MOTION.ease,
        clearProps: 'clipPath,transform,opacity',
        scrollTrigger: {
          trigger: frame,
          start: MOTION.triggerStart,
          once: true,
        },
      });
    }

    if (enableParallax && frame.hasAttribute('data-parallax')) {
      const img = frame.querySelector('[data-parallax-img]');
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.09, yPercent: -4 },
          {
            scale: 1.09,
            yPercent: 4,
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

  if (enableParallax) {
    document.querySelectorAll('.person-feature__frame [data-parallax-img]').forEach((img) => {
      const container = img.closest('.person-feature__frame') || img;
      gsap.fromTo(
        img,
        { scale: 1.08, yPercent: -4 },
        {
          scale: 1.08,
          yPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: MOTION.scrubSmoothing,
          },
        }
      );
    });
  }
}
