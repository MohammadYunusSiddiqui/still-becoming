// ============================================================================
// src/scripts/animations/timelineDraw.js
// Scrubbed ink & robotic servo animations synced directly to scroll position:
// 1. Top terracotta reading-progress bookmark line
// 2. Chapter 02 vertical spine drawing downward
// 3. Glowing servo carriage node tracking exact scroll travel along the spine
// ============================================================================

import gsap from 'gsap';

export function initTimelineDraw() {
  const progressBar = document.querySelector('[data-reading-progress]');
  if (progressBar) {
    gsap.to(progressBar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.2,
      },
    });
  }

  const timeline = document.querySelector('[data-timeline]');
  const spine = document.querySelector('[data-timeline-spine]');
  const carriage = document.querySelector('[data-timeline-carriage]');

  if (timeline && spine) {
    gsap.fromTo(
      spine,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: timeline,
          start: 'top 74%',
          end: 'bottom 66%',
          scrub: 0.35,
        },
      }
    );
  }

  if (timeline && carriage) {
    gsap.fromTo(
      carriage,
      { y: 0, rotate: 45 },
      {
        y: () => Math.max(0, timeline.offsetHeight - 36),
        rotate: 405, // full mechanical spin while descending the timeline
        ease: 'none',
        scrollTrigger: {
          trigger: timeline,
          start: 'top 74%',
          end: 'bottom 66%',
          scrub: 0.35,
          invalidateOnRefresh: true,
        },
      }
    );
  }
}
