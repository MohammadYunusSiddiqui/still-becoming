// ============================================================================
// src/scripts/animations/timelineDraw.js
// 1. Thin top orange scroll progress bar (0% -> 100%, works across viewports)
// 2. Chapter 02 vertical drawing timeline spine + progressive copper nodes
// 3. Gentle warm chapter chime when entering a new band (only if Sound is On)
// ============================================================================

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { sound } from '../soundEngine.js';

export function initTimelineDraw({ reduced = false } = {}) {
  const topFill = document.querySelector('[data-scroll-progress]');

  if (topFill) {
    if (reduced) {
      const updateSimple = () => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const ratio = Math.min(1, Math.max(0, window.scrollY / max));
        topFill.style.transform = `scaleX(${ratio})`;
      };
      updateSimple();
      window.addEventListener('scroll', updateSimple, { passive: true });
      window.addEventListener('resize', updateSimple, { passive: true });
    } else {
      gsap.to(topFill, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.15,
          invalidateOnRefresh: true,
        },
      });
    }
  }

  // Chapter 02 vertical drawing timeline line + copper node lighting
  const wrap = document.querySelector('[data-journey-timeline]');
  const spine = document.querySelector('[data-journey-spine]');
  const nodes = document.querySelectorAll('[data-timeline-node]');

  if (wrap && spine) {
    if (reduced) {
      gsap.set(spine, { scaleY: 1 });
      nodes.forEach((n) => n.classList.add('is-lit'));
    } else {
      gsap.fromTo(
        spine,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 76%',
            end: 'bottom 68%',
            scrub: 0.3,
            invalidateOnRefresh: true,
          },
        }
      );

      nodes.forEach((node) => {
        ScrollTrigger.create({
          trigger: node,
          start: 'top 72%',
          onEnter: () => node.classList.add('is-lit'),
          onLeaveBack: () => node.classList.remove('is-lit'),
        });
      });
    }
  }

  // Subtle harmonic sound cue when entering chapters (ignored unless Sound On)
  if (!reduced) {
    document.querySelectorAll('[data-ch-index]').forEach((section) => {
      const idx = Number(section.dataset.chIndex) || 0;
      ScrollTrigger.create({
        trigger: section,
        start: 'top 58%',
        onEnter: () => sound.chapterChime(idx),
      });
    });
  }
}
