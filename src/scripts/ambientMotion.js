// ============================================================================
// src/scripts/ambientMotion.js
// Lightweight living interactions (zero continuous getBoundingClientRect loops!):
// 1. Live slot-word role rotator in Hero (cycles continuously, pauses on hidden tab)
// 2. Live ticking IST clock (HH:MM:SS IST)
// 3. Magnetic button pull via gsap.quickTo() on fine pointers
// 4. Scroll-velocity marquee skew/surge responding live to scroll speed & direction
// ============================================================================

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initAmbientMotion() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  initLiveClock();

  if (prefersReduced) return;

  initRoleRotator();
  initVelocityMarquees();

  if (finePointer) {
    initMagneticButtons();
  }
}

function initLiveClock() {
  const clockEls = document.querySelectorAll('[data-ist-clock]');
  if (clockEls.length === 0) return;

  const fmt = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const render = () => {
    if (document.hidden) return;
    const text = `${fmt.format(new Date())} IST`;
    clockEls.forEach((el) => {
      el.textContent = text;
    });
  };

  render();
  window.setInterval(render, 1000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) render();
  });
}

function initRoleRotator() {
  const track = document.querySelector('[data-role-track]');
  if (!track) return;

  const items = track.querySelectorAll('.role-rotator__item');
  const totalUnique = items.length - 1;
  if (totalUnique <= 1) return;

  let index = 0;

  window.setInterval(() => {
    if (document.hidden) return;
    index += 1;
    gsap.to(track, {
      yPercent: -(index * 100) / items.length,
      duration: 0.65,
      ease: 'expo.out',
      onComplete: () => {
        if (index >= totalUnique) {
          index = 0;
          gsap.set(track, { yPercent: 0 });
        }
      },
    });
  }, 2800);
}

function initMagneticButtons() {
  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    const xTo = gsap.quickTo(btn, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(btn, 'y', { duration: 0.35, ease: 'power3.out' });

    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.24;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.28;
      xTo(dx);
      yTo(dy);
    });

    btn.addEventListener('pointerleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.55, ease: 'elastic.out(1, 0.4)' });
    });
  });
}

function initVelocityMarquees() {
  const marquees = Array.from(document.querySelectorAll('[data-velocity-marquee]'));
  if (marquees.length === 0) return;

  const skewSetters = marquees.map((el) => {
    const skewEl = el.querySelector('[data-marquee-skew]') || el;
    const dir = Number(el.dataset.marqueeDir) || 1;
    return {
      dir,
      skew: gsap.quickTo(skewEl, 'skewX', { duration: 0.4, ease: 'power3.out' }),
      shift: gsap.quickTo(skewEl, 'x', { duration: 0.45, ease: 'power3.out' }),
    };
  });

  gsap.registerPlugin(ScrollTrigger);

  let decayTimer = null;
  ScrollTrigger.create({
    trigger: document.documentElement,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => {
      const v = self.getVelocity();
      const clampedSkew = Math.max(-11, Math.min(11, v / 220));
      const clampedShift = Math.max(-90, Math.min(90, v / 35));

      skewSetters.forEach(({ dir, skew, shift }) => {
        skew(clampedSkew * dir * 0.7);
        shift(-clampedShift * dir);
      });

      window.clearTimeout(decayTimer);
      decayTimer = window.setTimeout(() => {
        skewSetters.forEach(({ skew, shift }) => {
          skew(0);
          shift(0);
        });
      }, 130);
    },
  });
}
