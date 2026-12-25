// ============================================================================
// src/scripts/animations/preloader.js
// Fullscreen obsidian preloader with numeric 000 -> 100 counter (inspired by
// noth.in & gianlucagradogna.com). Fast (~0.9s) and never blocks reduced motion.
// ============================================================================

import gsap from 'gsap';

export function runPreloader(onComplete) {
  const overlay = document.querySelector('[data-preloader]');
  const counterEl = document.querySelector('[data-preloader-counter]');
  const barEl = document.querySelector('[data-preloader-bar]');

  if (!overlay) {
    if (onComplete) onComplete();
    return;
  }

  const state = { val: 0 };
  const tl = gsap.timeline({
    onComplete: () => {
      overlay.classList.add('is-done');
      overlay.style.display = 'none';
      if (onComplete) onComplete();
    },
  });

  tl.to(state, {
    val: 100,
    duration: 0.9,
    ease: 'power2.inOut',
    onUpdate: () => {
      if (counterEl) counterEl.textContent = String(Math.round(state.val)).padStart(3, '0');
    },
  });

  if (barEl) {
    tl.to(
      barEl,
      { scaleX: 1, duration: 0.9, ease: 'power2.inOut' },
      0
    );
  }

  // Slide curtain smoothly upward to reveal the 60/40 hero
  tl.to(overlay, {
    yPercent: -100,
    duration: 0.65,
    ease: 'expo.inOut',
  });
}
