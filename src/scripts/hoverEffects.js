// ============================================================================
// src/scripts/hoverEffects.js
// Event-driven lightweight micro-interactions (ZERO continuous rAF loops!):
// 1. [data-hover-decode] — symbol morph/scramble on mouseenter only
// 2. Crisp click/tap pulse ring (created only on pointerdown, auto-removed)
// ============================================================================

const SYMBOLS = '01//<>+*=_-';

export function initHoverEffects() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  initHoverDecode();
  initClickPulse();
}

function initHoverDecode() {
  const targets = document.querySelectorAll('[data-hover-decode]');

  targets.forEach((el) => {
    let running = false;

    el.addEventListener('mouseenter', () => {
      if (running) return;
      const original = el.dataset.hoverDecode || el.textContent;
      if (!original) return;
      running = true;

      let frame = 0;
      const total = 12;

      const timer = window.setInterval(() => {
        frame += 1;
        const progress = frame / total;
        let out = '';

        for (let i = 0; i < original.length; i++) {
          const ch = original[i];
          if (ch === ' ' || ch === '/' || ch === '.' || ch === '—') {
            out += ch;
          } else if (i / original.length < progress) {
            out += ch;
          } else {
            out += SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
          }
        }

        el.textContent = out;
        if (frame >= total) {
          el.textContent = original;
          window.clearInterval(timer);
          running = false;
        }
      }, 28);
    });
  });
}

function initClickPulse() {
  window.addEventListener(
    'pointerdown',
    (e) => {
      const ring = document.createElement('span');
      ring.className = 'tap-pulse';
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
      document.body.appendChild(ring);
      ring.addEventListener('animationend', () => ring.remove(), { once: true });
    },
    { passive: true }
  );
}
