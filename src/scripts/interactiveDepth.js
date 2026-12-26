// ============================================================================
// src/scripts/interactiveDepth.js
// Lightweight event-driven depth utilities (zero continuous rAF loops!):
// 1. Pauses ambient marquee animations when browser tab is hidden.
// 2. Smooth CSS-3D hover tilt via gsap.quickTo() on real portrait frames.
// ============================================================================

import gsap from 'gsap';

export function initInteractiveDepth() {
  initTabVisibilityPause();
  initPortraitTilt();
}

function initTabVisibilityPause() {
  const sync = () => {
    document.documentElement.classList.toggle('is-tab-hidden', document.hidden);
  };
  sync();
  document.addEventListener('visibilitychange', sync);
}

function initPortraitTilt() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (prefersReduced || !finePointer) return;

  const cards = document.querySelectorAll('[data-tilt-card]');
  cards.forEach((card) => {
    const inner = card.querySelector('[data-tilt-inner]') || card;
    const maxAngle = Number(card.dataset.tiltMax) || 5;

    const rotX = gsap.quickTo(inner, 'rotationX', { duration: 0.42, ease: 'power3.out' });
    const rotY = gsap.quickTo(inner, 'rotationY', { duration: 0.42, ease: 'power3.out' });
    const shiftX = gsap.quickTo(inner, 'x', { duration: 0.42, ease: 'power3.out' });
    const shiftY = gsap.quickTo(inner, 'y', { duration: 0.42, ease: 'power3.out' });

    gsap.set(card, { perspective: 1000 });
    gsap.set(inner, { transformStyle: 'preserve-3d' });

    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
      rotY(nx * maxAngle * 2);
      rotX(-ny * maxAngle * 2);
      shiftX(nx * 5);
      shiftY(ny * 5);
    });

    card.addEventListener('pointerleave', () => {
      rotX(0);
      rotY(0);
      shiftX(0);
      shiftY(0);
    });
  });
}
