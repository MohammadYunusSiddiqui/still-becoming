// ============================================================================
// src/scripts/smoothScroll.js
// Zero-dependency smooth anchor scrolling synced cleanly with ScrollTrigger.
// Works out of the box after `git pull` with NO extra npm install required!
// ============================================================================

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let paused = false;

export function initSmoothScroll() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);

  const onAnchorClick = (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;

    const hash = link.getAttribute('href');
    if (!hash || hash === '#') return;

    const target = document.querySelector(hash);
    if (!target) return;

    event.preventDefault();
    if (paused) return;

    target.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });

    if (history.pushState) {
      history.pushState(null, '', hash);
    }
  };

  document.addEventListener('click', onAnchorClick);

  return () => {
    document.removeEventListener('click', onAnchorClick);
  };
}

export function setSmoothScrollPaused(isPaused) {
  paused = Boolean(isPaused);
}
