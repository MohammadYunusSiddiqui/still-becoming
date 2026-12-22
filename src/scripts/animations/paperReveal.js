// ============================================================================
// src/scripts/animations/paperReveal.js
// Unmistakable mechanical scroll reveals:
// - Opposing horizontal rail slides on tilted cards (x: ±46px → 0)
// - Crisp paper emergence on all sheets
// - Batched staggered editorial copy
// - Horizontal ink divider draws
// - Subtle robotic telemetry decode scramble on [data-decode] chapter codes
// ============================================================================

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION } from './config.js';

const SCRAMBLE_CHARS = '01//_-ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function decodeText(el) {
  const finalText = el.dataset.decode;
  if (!finalText) return;
  let frame = 0;
  const totalFrames = 18;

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
  }, 32);
}

export function initPaperReveals() {
  // 1. Robotic paper sheets slide cleanly along opposing horizontal/vertical tracks
  const sheets = document.querySelectorAll('[data-paper-reveal]');
  sheets.forEach((sheet) => {
    const tiltAttr = sheet.dataset.tilt;
    const fromX =
      tiltAttr === 'left'
        ? -MOTION.distance.paperX
        : tiltAttr === 'right'
          ? MOTION.distance.paperX
          : 0;
    const fromRotate =
      tiltAttr === 'left'
        ? -MOTION.tiltSettle
        : tiltAttr === 'right'
          ? MOTION.tiltSettle
          : 0;

    gsap.from(sheet, {
      x: fromX,
      y: MOTION.distance.paperY,
      opacity: 0,
      scale: 0.96,
      rotation: fromRotate,
      duration: MOTION.duration.base,
      ease: MOTION.ease,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: sheet,
        start: MOTION.triggerStart,
        once: true,
      },
    });
  });

  // 2. Staggered editorial lines & habits
  const textTargets = gsap.utils.toArray('[data-text-stagger]');
  if (textTargets.length > 0) {
    gsap.set(textTargets, { opacity: 0, y: MOTION.distance.textY });

    ScrollTrigger.batch(textTargets, {
      start: MOTION.triggerStart,
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: MOTION.duration.fast + 0.18,
          ease: MOTION.easeSoft,
          stagger: MOTION.stagger,
          clearProps: 'transform,opacity',
        });
      },
    });
  }

  // 3. Horizontal ink divider lines sweep left → right
  const inkLines = document.querySelectorAll('[data-ink-line]');
  inkLines.forEach((line) => {
    gsap.from(line, {
      scaleX: 0,
      transformOrigin: 'left center',
      duration: MOTION.duration.inkLine,
      ease: MOTION.ease,
      scrollTrigger: {
        trigger: line,
        start: 'top 92%',
        once: true,
      },
    });
  });

  // 4. Robotic decode flicker on chapter telemetry codes (CH.01, CH.02, ...)
  const decoders = document.querySelectorAll('[data-decode]');
  decoders.forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 92%',
      once: true,
      onEnter: () => decodeText(el),
    });
  });
}
