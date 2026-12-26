// ============================================================================
// src/scripts/animations/paperReveal.js
// Distinct, lightweight GPU-only scroll animations across every chapter:
// - slide-left / slide-right : horizontal rail slides
// - flip-up                  : subtle 3D cardboard lift
// - unfold                   : vertical scale settle
// - zoom                     : crisp lens-lock settle
// - curtain                  : horizontal clip-path wipe on titles & quotes
// - wave-group               : staggered wave on lists, traits & pillars
// - [data-ghost-num]         : oversized numeral parallax drift
// - [data-decode]            : one-shot robotic telemetry decode
// ============================================================================

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION } from './config.js';

const SCRAMBLE_CHARS = '01//_-+*<>ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function decodeText(el) {
  const finalText = el.dataset.decode;
  if (!finalText) return;
  let frame = 0;
  const totalFrames = 14;

  const timer = window.setInterval(() => {
    frame += 1;
    const progress = frame / totalFrames;
    let out = '';

    for (let i = 0; i < finalText.length; i++) {
      const ch = finalText[i];
      if (ch === ' ' || ch === '.' || ch === '/') {
        out += ch;
      } else if (i / finalText.length < progress) {
        out += ch;
      } else {
        out += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
      }
    }

    el.textContent = out;
    if (frame >= totalFrames) {
      el.textContent = finalText;
      window.clearInterval(timer);
    }
  }, 28);
}

export function initPaperReveals() {
  const triggerFor = (el) => ({
    trigger: el,
    start: MOTION.triggerStart,
    once: true,
  });

  // 1. Horizontal rail glides
  document.querySelectorAll('[data-anim="slide-left"]').forEach((el) => {
    gsap.from(el, {
      x: -34,
      opacity: 0,
      duration: MOTION.duration.base,
      ease: MOTION.ease,
      clearProps: 'transform,opacity',
      scrollTrigger: triggerFor(el),
    });
  });

  document.querySelectorAll('[data-anim="slide-right"]').forEach((el) => {
    gsap.from(el, {
      x: 34,
      opacity: 0,
      duration: MOTION.duration.base,
      ease: MOTION.ease,
      clearProps: 'transform,opacity',
      scrollTrigger: triggerFor(el),
    });
  });

  // 2. Cardboard lift (subtle 3D perspective fold)
  document.querySelectorAll('[data-anim="flip-up"]').forEach((el) => {
    gsap.from(el, {
      y: 36,
      rotationX: 10,
      transformPerspective: 900,
      transformOrigin: 'center bottom',
      opacity: 0,
      duration: MOTION.duration.base + 0.1,
      ease: MOTION.ease,
      clearProps: 'transform,opacity',
      scrollTrigger: triggerFor(el),
    });
  });

  // 3. Vertical sheet unfold
  document.querySelectorAll('[data-anim="unfold"]').forEach((el) => {
    gsap.from(el, {
      y: 26,
      scaleY: 0.92,
      transformOrigin: 'center top',
      opacity: 0,
      duration: MOTION.duration.base,
      ease: MOTION.ease,
      clearProps: 'transform,opacity',
      scrollTrigger: triggerFor(el),
    });
  });

  // 4. Optical zoom settle
  document.querySelectorAll('[data-anim="zoom"]').forEach((el) => {
    gsap.from(el, {
      scale: 0.92,
      y: 18,
      opacity: 0,
      duration: MOTION.duration.base,
      ease: MOTION.easeSnap,
      clearProps: 'transform,opacity',
      scrollTrigger: triggerFor(el),
    });
  });

  // 5. Horizontal clip-path curtain wipe on titles & pull quotes
  document.querySelectorAll('[data-anim="curtain"]').forEach((el) => {
    gsap.from(el, {
      clipPath: 'inset(0% 100% 0% 0%)',
      x: -10,
      opacity: 0,
      duration: MOTION.duration.slow,
      ease: MOTION.ease,
      clearProps: 'clipPath,transform,opacity',
      scrollTrigger: triggerFor(el),
    });
  });

  // 5b. Shutter-left wipe on feature portrait frame
  document.querySelectorAll('[data-anim="shutter-left"]').forEach((el) => {
    gsap.from(el, {
      clipPath: 'inset(0% 100% 0% 0%)',
      scale: 0.96,
      opacity: 0,
      duration: MOTION.duration.slow + 0.1,
      ease: MOTION.ease,
      clearProps: 'clipPath,transform,opacity',
      scrollTrigger: triggerFor(el),
    });
  });

  // 5c. Project image frame clip-path reveal
  document.querySelectorAll('[data-work-frame]').forEach((el) => {
    gsap.from(el, {
      clipPath: 'inset(10% 0% 0% 0%)',
      opacity: 0,
      duration: 0.72,
      ease: MOTION.ease,
      clearProps: 'clipPath,opacity',
      scrollTrigger: triggerFor(el),
    });
  });

  // 6. Staggered wave on child items (traits, philosophy rows, future pillars)
  document.querySelectorAll('[data-anim="wave-group"]').forEach((group) => {
    const items = group.children;
    if (!items || items.length === 0) return;

    gsap.from(items, {
      y: 18,
      scale: 0.94,
      opacity: 0,
      duration: MOTION.duration.fast + 0.12,
      ease: MOTION.easeSnap,
      stagger: 0.055,
      clearProps: 'transform,opacity',
      scrollTrigger: triggerFor(group),
    });
  });

  // 7. Horizontal ink divider draw
  document.querySelectorAll('[data-ink-line]').forEach((line) => {
    gsap.from(line, {
      scaleX: 0,
      transformOrigin: 'left center',
      duration: MOTION.duration.inkLine,
      ease: MOTION.ease,
      scrollTrigger: triggerFor(line),
    });
  });

  // 8. One-shot telemetry decode on chapter codes
  document.querySelectorAll('[data-decode]').forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 94%',
      once: true,
      onEnter: () => decodeText(el),
    });
  });

  // 9. Ghosted oversized chapter numerals drift subtly with scroll
  document.querySelectorAll('[data-ghost-num]').forEach((num) => {
    gsap.fromTo(
      num,
      { yPercent: -12 },
      {
        yPercent: 22,
        ease: 'none',
        scrollTrigger: {
          trigger: num.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5,
        },
      }
    );
  });

  // 10. Dramatic Scroll-Pinned Manifesto Band (desktop pinned, mobile natural scroll)
  const scrubSection = document.querySelector('[data-manifesto-scrub]');
  const scrubWrap = document.querySelector('[data-scrub-words]');
  const scrubGhost = document.querySelector('[data-manifesto-ghost]');
  const scrubBar = document.querySelector('[data-manifesto-bar]');

  if (scrubSection && scrubWrap) {
    const scrubWords = scrubWrap.querySelectorAll('.scrub-word');
    const isDesktop = window.matchMedia('(min-width: 900px)').matches;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scrubSection,
        start: isDesktop ? 'top top' : 'top 80%',
        end: isDesktop ? '+=95%' : 'bottom 55%',
        scrub: 0.35,
        pin: isDesktop,
        anticipatePin: 1,
      },
    });

    tl.fromTo(
      scrubSection,
      { backgroundColor: '#0D0E10' },
      {
        keyframes: [
          { backgroundColor: '#35150E', duration: 0.5 },
          { backgroundColor: '#0D0E10', duration: 0.5 },
        ],
        ease: 'none',
      },
      0
    );

    if (scrubGhost) {
      tl.fromTo(scrubGhost, { xPercent: 8 }, { xPercent: -28, ease: 'none' }, 0);
    }

    if (scrubWords.length > 0) {
      tl.fromTo(
        scrubWords,
        { opacity: 0.14, y: 14, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, ease: 'none', stagger: 0.055 },
        0.04
      );
    }

    if (scrubBar) {
      tl.fromTo(scrubBar, { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0);
    }
  }

  // 10b. Repeating timeline slides (replay smoothly when scrolling back up!)
  document.querySelectorAll('[data-anim-repeat]').forEach((el) => {
    const dir = el.dataset.animRepeat === 'slide-right' ? 42 : -42;
    gsap.from(el, {
      x: dir,
      opacity: 0,
      duration: 0.65,
      ease: MOTION.ease,
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none reverse',
      },
    });
  });

  // 10c. Scroll-scrubbed physical lift on Chapter 03 project cards
  document.querySelectorAll('[data-work-scrub]').forEach((card) => {
    gsap.fromTo(
      card,
      { scale: 0.95, y: 28 },
      {
        scale: 1,
        y: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: card,
          start: 'top 95%',
          end: 'top 45%',
          scrub: 0.35,
        },
      }
    );
  });

  // 11. Monumental footer rise
  document.querySelectorAll('[data-anim="slide-up-big"]').forEach((el) => {
    gsap.from(el, {
      y: 44,
      opacity: 0,
      duration: 0.85,
      ease: MOTION.ease,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 95%',
        once: true,
      },
    });
  });
}
