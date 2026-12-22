// ============================================================================
// src/scripts/pointerLight.js
// Interactive Pointer / Tap Inspection Lamp & Dynamic Cast Shadow Engine.
//
// Wherever your mouse moves or finger taps:
// 1. A warm directional light beam radiates from that exact point (--lamp-x/y).
// 2. Every nearby robotic paper plate & photo mount casts a REAL opposite-side
//    shadow (--sx, --sy), receives a specular facing glow (--lx, --ly, --la),
//    and snaps its L-bracket corner locks inward (.is-lit).
// 3. Photo mounts tilt subtly in 3D (--rx, --ry) toward/away from the light.
// 4. Clicks/taps emit an expanding warm light-pulse ripple (.tap-pulse).
// ============================================================================

const LAMP_MODES = ['on', 'max', 'off'];

export function initPointerLight() {
  const root = document.documentElement;
  const coordsEl = document.querySelector('[data-pointer-coords]');
  const reticleEl = document.querySelector('[data-cursor-reticle]');
  const toggleBtn = document.querySelector('[data-lamp-toggle]');
  const toggleLabel = document.querySelector('[data-lamp-label]');
  const reactEls = Array.from(document.querySelectorAll('.light-react'));
  const magneticBtns = Array.from(document.querySelectorAll('.magnetic-btn'));

  // Smooth spring-lerped pointer position (starts gracefully over cover portrait)
  let targetX = window.innerWidth * 0.62;
  let targetY = window.innerHeight * 0.42;
  let currentX = targetX;
  let currentY = targetY;
  let modeIndex = 0; // 'on'
  let rafId = null;

  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const updateMode = (idx) => {
    modeIndex = idx % LAMP_MODES.length;
    const mode = LAMP_MODES[modeIndex];
    root.setAttribute('data-lamp-mode', mode);
    if (toggleBtn) toggleBtn.setAttribute('data-mode', mode);
    if (toggleLabel) {
      toggleLabel.textContent = mode === 'on' ? 'Lamp' : mode === 'max' ? 'Beam+' : 'Off';
    }
  };

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      updateMode(modeIndex + 1);
      if (LAMP_MODES[modeIndex] !== 'off') {
        const rect = toggleBtn.getBoundingClientRect();
        emitTapPulse(rect.left + rect.width / 2, rect.top + rect.height / 2);
      }
    });
  }

  function emitTapPulse(x, y) {
    if (isReducedMotion || LAMP_MODES[modeIndex] === 'off') return;
    const pulse = document.createElement('span');
    pulse.className = 'tap-pulse';
    pulse.style.left = `${x}px`;
    pulse.style.top = `${y}px`;
    document.body.appendChild(pulse);
    pulse.addEventListener('animationend', () => pulse.remove(), { once: true });
  }

  function updateCoordinates(x, y) {
    targetX = x;
    targetY = y;
    if (coordsEl) {
      const px = String(Math.round(x)).padStart(3, '0');
      const py = String(Math.round(y)).padStart(3, '0');
      coordsEl.textContent = `X:${px} Y:${py}`;
    }
  }

  // Desktop mouse tracking (keeps sticky nav buttons crisp & unobstructed)
  window.addEventListener(
    'pointermove',
    (e) => {
      updateCoordinates(e.clientX, e.clientY);
      if (reticleEl && e.pointerType === 'mouse') {
        const overNav = Boolean(e.target && e.target.closest && e.target.closest('[data-story-nav]'));
        reticleEl.classList.toggle('is-visible', !overNav);
        reticleEl.style.left = `${e.clientX}px`;
        reticleEl.style.top = `${e.clientY}px`;
      }
    },
    { passive: true }
  );

  // Mobile touch & click light beam + pulse ripple
  window.addEventListener(
    'pointerdown',
    (e) => {
      updateCoordinates(e.clientX, e.clientY);
      emitTapPulse(e.clientX, e.clientY);
    },
    { passive: true }
  );

  // Reticle morphs when hovering interactive links, buttons, or photo plates inside main content
  const hoverSelector = 'main a, main button, footer a, .photo-mount, .paper-sheet--interactive';
  document.addEventListener('pointerover', (e) => {
    if (reticleEl && e.target.closest(hoverSelector)) {
      reticleEl.classList.add('is-hovering');
    }
  });
  document.addEventListener('pointerout', (e) => {
    if (reticleEl && e.target.closest(hoverSelector)) {
      reticleEl.classList.remove('is-hovering');
    }
  });

  // Hide crosshair when pointer leaves window
  document.addEventListener('pointerleave', () => {
    if (reticleEl) reticleEl.classList.remove('is-visible');
  });

  // Magnetic subtle pull on primary buttons
  if (!isReducedMotion) {
    magneticBtns.forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // Main animation frame loop: computes dynamic cast shadows & specular angles
  function render() {
    currentX += (targetX - currentX) * 0.16;
    currentY += (targetY - currentY) * 0.16;

    root.style.setProperty('--lamp-x', `${currentX.toFixed(1)}px`);
    root.style.setProperty('--lamp-y', `${currentY.toFixed(1)}px`);

    const lampOn = LAMP_MODES[modeIndex] !== 'off';
    const power = LAMP_MODES[modeIndex] === 'max' ? 1.4 : 1;

    if (lampOn && reactEls.length > 0) {
      const vh = window.innerHeight;
      for (let i = 0; i < reactEls.length; i++) {
        const el = reactEls[i];
        const rect = el.getBoundingClientRect();

        // Skip elements far outside the current viewport for crisp 60fps
        if (rect.bottom < -180 || rect.top > vh + 180) continue;

        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;

        // Vector from pointer lamp → element center
        const dx = cx - currentX;
        const dy = cy - currentY;
        const dist = Math.hypot(dx, dy);

        // Proximity falloff: strongest within ~560px
        const radius = 580;
        const proximity = Math.max(0, 1 - dist / radius);

        // Cast shadow points OPPOSITE to the light source (scaled cleanly)
        const maxShadow = 24 * power;
        const normX = dx / (Math.max(dist, 90));
        const normY = dy / (Math.max(dist, 90));
        const shadowX = Math.max(-maxShadow, Math.min(maxShadow, normX * 22 * (0.45 + proximity * 0.85)));
        const shadowY = Math.max(-maxShadow, Math.min(maxShadow, normY * 22 * (0.45 + proximity * 0.85) + 6));

        // Local light reflection position inside element (in %)
        const localX = ((currentX - rect.left) / Math.max(rect.width, 1)) * 100;
        const localY = ((currentY - rect.top) / Math.max(rect.height, 1)) * 100;

        el.style.setProperty('--sx', `${shadowX.toFixed(1)}px`);
        el.style.setProperty('--sy', `${shadowY.toFixed(1)}px`);
        el.style.setProperty('--lx', `${Math.max(-25, Math.min(125, localX)).toFixed(1)}%`);
        el.style.setProperty('--ly', `${Math.max(-25, Math.min(125, localY)).toFixed(1)}%`);
        el.style.setProperty('--la', `${(0.14 + proximity * 0.86 * power).toFixed(2)}`);

        // Clamp L-bracket reticle locks when light hits close
        if (el.classList.contains('reticle-box')) {
          el.classList.toggle('is-lit', proximity > 0.56);
        }

        // Subtle 3D tilt on photo plates reacting to nearby pointer lamp
        if (!isReducedMotion && el.classList.contains('light-tilt')) {
          const tiltAmp = proximity * 7.5 * power;
          const rx = Math.max(-8, Math.min(8, (dy / Math.max(rect.height, 140)) * -tiltAmp));
          const ry = Math.max(-8, Math.min(8, (dx / Math.max(rect.width, 140)) * tiltAmp));
          el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
          el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
        }
      }
    }

    rafId = window.requestAnimationFrame(render);
  }

  // Kick off lighting engine cleanly
  updateCoordinates(targetX, targetY);
  rafId = window.requestAnimationFrame(render);

  return () => {
    if (rafId) window.cancelAnimationFrame(rafId);
  };
}
