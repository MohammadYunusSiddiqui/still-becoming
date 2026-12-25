// ============================================================================
// src/scripts/animations/worksPin.js
// Syncs the pinned right-hand Works index counter (01 -> 02 -> 03) with
// the scrolling left-hand project dossiers (inspired by gianlucagradogna.com).
// Triggers a soft Web Audio detent tick when the active project switches!
// ============================================================================

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { sound } from '../soundEngine.js';

export function initWorksPin() {
  const cards = document.querySelectorAll('[data-work-card]');
  const numEl = document.querySelector('[data-sticky-num]');
  const titleEl = document.querySelector('[data-sticky-title]');
  const statusEl = document.querySelector('[data-sticky-status]');
  const dots = document.querySelectorAll('[data-sticky-dot]');

  if (cards.length === 0 || !numEl) return;

  let currentNum = numEl.textContent.trim();

  function setActive(card) {
    const num = card.dataset.workNum;
    const title = card.dataset.workTitle;
    const status = card.dataset.workStatus;
    if (!num || num === currentNum) return;

    currentNum = num;
    sound.counterFlip();

    gsap.fromTo(
      numEl,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.35, ease: 'expo.out' }
    );
    numEl.textContent = num;

    if (titleEl) {
      gsap.fromTo(
        titleEl,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.32, ease: 'power3.out' }
      );
      titleEl.textContent = title;
    }

    if (statusEl) {
      statusEl.textContent = status;
      statusEl.className = 'pill ' + (status.includes('LIVE') ? 'pill--live' : status.includes('GITHUB') ? 'pill--accent' : 'pill--muted');
    }

    dots.forEach((dot) => {
      dot.classList.toggle('is-active', dot.dataset.stickyDot === num);
    });
  }

  cards.forEach((card) => {
    ScrollTrigger.create({
      trigger: card,
      start: 'top 58%',
      end: 'bottom 42%',
      onEnter: () => setActive(card),
      onEnterBack: () => setActive(card),
    });
  });
}
