// ============================================================================
// src/scripts/interactiveDepth.js
// Lightweight, event-driven interactive polish (ZERO infinite rAF loops!):
// 1. Subtle CSS-3D pointer tilt on [data-tilt-card] (real photos & project frames)
//    via gsap.quickTo — disabled automatically on touch devices & reduced-motion.
// 2. Live Burhanpur IST clock ([data-ist-clock]) updated calmly every 30s.
// 3. Pauses subtle CSS ambient motion & clock whenever browser tab is hidden.
// 4. Pure-CSS accordion toggle support for Journey learning principles.
// ============================================================================

import gsap from 'gsap';
import { sound } from './soundEngine.js';

export function initInteractiveDepth() {
  initTabVisibilityGuard();
  initLocalClock();
  initAccordions();
  initPortraitTilt();
}

function initTabVisibilityGuard() {
  const sync = () => {
    document.documentElement.classList.toggle('is-tab-hidden', document.hidden);
  };
  sync();
  document.addEventListener('visibilitychange', sync);
}

function initLocalClock() {
  const clockEls = document.querySelectorAll('[data-ist-clock]');
  if (clockEls.length === 0) return;

  const formatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const render = () => {
    if (document.hidden) return;
    const text = `${formatter.format(new Date())} IST`;
    clockEls.forEach((el) => {
      el.textContent = text;
    });
  };

  render();
  const timer = window.setInterval(render, 30000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) render();
  });

  return () => window.clearInterval(timer);
}

function initAccordions() {
  const triggers = document.querySelectorAll('[data-accordion-trigger]');
  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('[data-accordion-item]');
      if (!item) return;
      const isOpen = item.classList.contains('is-open');

      // Close sibling items cleanly for calm editorial rhythm
      const parent = item.parentElement;
      if (parent) {
        parent.querySelectorAll('[data-accordion-item].is-open').forEach((other) => {
          if (other !== item) {
            other.classList.remove('is-open');
            const otherBtn = other.querySelector('[data-accordion-trigger]');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          }
        });
      }

      item.classList.toggle('is-open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
      sound.counterFlip();
    });
  });
}

function initPortraitTilt() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (prefersReduced || !finePointer) return;

  const cards = document.querySelectorAll('[data-tilt-card]');
  cards.forEach((card) => {
    const inner = card.querySelector('[data-tilt-inner]') || card;
    const maxAngle = Number(card.dataset.tiltMax) || 6;

    const rotX = gsap.quickTo(inner, 'rotationX', { duration: 0.45, ease: 'power3.out' });
    const rotY = gsap.quickTo(inner, 'rotationY', { duration: 0.45, ease: 'power3.out' });
    const shiftX = gsap.quickTo(inner, 'x', { duration: 0.45, ease: 'power3.out' });
    const shiftY = gsap.quickTo(inner, 'y', { duration: 0.45, ease: 'power3.out' });

    gsap.set(card, { perspective: 1000 });
    gsap.set(inner, { transformStyle: 'preserve-3d' });

    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
      rotY(nx * maxAngle * 2);
      rotX(-ny * maxAngle * 2);
      shiftX(nx * 6);
      shiftY(ny * 6);
    });

    card.addEventListener('pointerleave', () => {
      rotX(0);
      rotY(0);
      shiftX(0);
      shiftY(0);
    });
  });
}
