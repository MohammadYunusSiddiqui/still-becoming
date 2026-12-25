// ============================================================================
// src/scripts/animations/timelineDraw.js
// Right-edge scroll progress rail + warm chapter chime trigger on scroll.
// ============================================================================

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { sound } from '../soundEngine.js';

export function initTimelineDraw() {
  const edgeFill = document.querySelector('[data-edge-progress]');
  if (edgeFill) {
    gsap.to(edgeFill, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.2,
      },
    });
  }

  // Trigger a gentle harmonic sound chime when entering a new chapter band
  document.querySelectorAll('[data-ch-index]').forEach((section) => {
    const idx = Number(section.dataset.chIndex) || 0;
    ScrollTrigger.create({
      trigger: section,
      start: 'top 55%',
      onEnter: () => sound.chapterChime(idx),
    });
  });
}
