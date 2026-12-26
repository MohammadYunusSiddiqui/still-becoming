// ============================================================================
// src/scripts/smoothScroll.js
// Lightweight Lenis smooth scrolling synced directly with GSAP ScrollTrigger.
// - Automatically disabled when prefers-reduced-motion: reduce is active.
// - Smoothly intercepts internal #anchor links so dock & CTA clicks glide.
// - Exposes setSmoothScrollPaused() for the fullscreen menu overlay.
// ============================================================================

import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let lenisInstance = null;
let tickerFn = null;

export function initSmoothScroll() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || lenisInstance) return () => {};

  gsap.registerPlugin(ScrollTrigger);

  const lenis = new Lenis({
    lerp: 0.095,
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.4,
    autoRaf: false,
  });

  lenisInstance = lenis;

  // Keep ScrollTrigger in exact lockstep with Lenis interpolated scroll position
  lenis.on('scroll', ScrollTrigger.update);

  tickerFn = (time) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(tickerFn);
  gsap.ticker.lagSmoothing(0);

  // Smooth internal anchor navigation (chapter dock, hero CTAs, works index)
  const onAnchorClick = (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;

    const hash = link.getAttribute('href');
    if (!hash || hash === '#') return;

    const target = document.querySelector(hash);
    if (!target) return;

    event.preventDefault();
    lenis.scrollTo(target, {
      offset: -10,
      duration: 1.05,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });

    if (history.pushState) {
      history.pushState(null, '', hash);
    }
  };

  document.addEventListener('click', onAnchorClick);

  return () => {
    document.removeEventListener('click', onAnchorClick);
    if (tickerFn) {
      gsap.ticker.remove(tickerFn);
      tickerFn = null;
    }
    lenis.destroy();
    lenisInstance = null;
  };
}

export function setSmoothScrollPaused(paused) {
  if (!lenisInstance) return;
  if (paused) {
    lenisInstance.stop();
  } else {
    lenisInstance.start();
  }
}
