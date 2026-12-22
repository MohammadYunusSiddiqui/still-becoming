// ============================================================================
// src/scripts/animations/timelineDraw.js
// Scrubbed ink lines synced directly to scroll position:
// 1. Top reading-progress terracotta bookmark line
// 2. Chapter 02 vertical timeline spine
// ============================================================================

import gsap from 'gsap';

export function initTimelineDraw() {
  // 1. Top reading progress bookmark across the whole monograph
  const progressBar = document.querySelector('[data-reading-progress]');
  if (progressBar) {
    gsap.to(progressBar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.25,
      },
    });
  }

  // 2. Chapter 02 vertical ink spine drawing downward with scroll
  const timeline = document.querySelector('[data-timeline]');
  const spine = document.querySelector('[data-timeline-spine]');
  if (timeline && spine) {
    gsap.fromTo(
      spine,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: timeline,
          start: 'top 72%',
          end: 'bottom 68%',
          scrub: 0.4,
        },
      }
    );
  }
}
