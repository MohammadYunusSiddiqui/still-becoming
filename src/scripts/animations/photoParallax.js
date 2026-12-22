// ============================================================================
// src/scripts/animations/photoParallax.js
// Mechanical aperture shutter reveal on photo frames + scroll parallax glide.
// NOTE: We animate the inner `.photo-mount__viewport` separately from the outer
// 3D pointer-tilt transform so both animations compose smoothly at 60fps.
// ============================================================================

import gsap from 'gsap';
import { MOTION } from './config.js';

export function initPhotoReveals({ enableParallax = true } = {}) {
  const frames = document.querySelectorAll('[data-photo-frame]');

  frames.forEach((frame) => {
    const isHeroPhoto = Boolean(frame.closest('[data-hero-photo]'));
    const viewport = frame.querySelector('.photo-mount__viewport');

    if (viewport && !isHeroPhoto) {
      gsap.from(viewport, {
        clipPath: 'inset(18% 0% 18% 0%)',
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

      const img = frame.querySelector('[data-parallax-img]');
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.1, yPercent: -5 },
          {
            scale: 1.1,
            yPercent: 5,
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
