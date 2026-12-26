// ============================================================================
// src/scripts/animations/worksPin.js
// Synchronizes the active project navigation index using IntersectionObserver
// and drives the vertical rolling Odometer counter (01 -> 02 -> 03) smoothly!
// ============================================================================

import gsap from 'gsap';
import { sound } from '../soundEngine.js';

export function initWorksPin() {
  const cards = Array.from(document.querySelectorAll('[data-work-card]'));
  const numEl = document.querySelector('[data-sticky-num]');
  const odoTrack = document.querySelector('[data-odometer-track]');
  const titleEl = document.querySelector('[data-sticky-title]');
  const statusEl = document.querySelector('[data-sticky-status]');
  const dots = Array.from(document.querySelectorAll('[data-sticky-dot]'));

  if (cards.length === 0 || !('IntersectionObserver' in window)) {
    return () => {};
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentNum = numEl ? numEl.textContent.trim() : '01';
  const visibilityMap = new Map();

  function setActive(card) {
    const num = card.dataset.workNum;
    const idx = Number(card.dataset.workIndex) || 0;
    const title = card.dataset.workTitle;
    const status = card.dataset.workStatus;
    if (!num || num === currentNum) return;

    currentNum = num;
    sound.counterFlip();

    if (odoTrack) {
      const yPercent = -(idx * 100) / Math.max(1, cards.length);
      if (reduced) {
        gsap.set(odoTrack, { yPercent });
      } else {
        gsap.to(odoTrack, {
          yPercent,
          duration: 0.55,
          ease: 'expo.out',
        });
      }
    }

    if (numEl) numEl.textContent = num;

    if (titleEl) {
      titleEl.textContent = title;
      if (!reduced) {
        gsap.fromTo(titleEl, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.34, ease: 'expo.out' });
      }
    }

    if (statusEl) {
      statusEl.textContent = status;
      const lower = (status || '').toLowerCase();
      statusEl.className =
        'pill ' + (lower.includes('live website') ? 'pill--live' : lower.includes('github') ? 'pill--accent' : 'pill--muted');
    }

    dots.forEach((dot) => {
      const active = dot.dataset.stickyDot === num;
      dot.classList.toggle('is-active', active);
      if (active) {
        dot.setAttribute('aria-current', 'true');
      } else {
        dot.removeAttribute('aria-current');
      }
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        visibilityMap.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0);
      });

      let bestCard = null;
      let bestRatio = 0;
      for (const [card, ratio] of visibilityMap.entries()) {
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestCard = card;
        }
      }

      if (bestCard && bestRatio > 0.15) {
        setActive(bestCard);
      }
    },
    {
      rootMargin: '-18% 0px -22% 0px',
      threshold: [0, 0.15, 0.35, 0.55, 0.75, 1],
    }
  );

  cards.forEach((card) => observer.observe(card));

  return () => {
    observer.disconnect();
    visibilityMap.clear();
  };
}
