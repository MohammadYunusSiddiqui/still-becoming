// ============================================================================
// src/scripts/main.js
// Clean modular entry point:
// interactions + Lenis smooth scroll + hover decode + CSS-3D portrait depth +
// Web Audio sound engine + GSAP ScrollTrigger choreography.
// ============================================================================

import { initInteractions } from './interactions.js';
import { initSmoothScroll } from './smoothScroll.js';
import { initHoverEffects } from './hoverEffects.js';
import { initInteractiveDepth } from './interactiveDepth.js';
import { initSoundUI } from './soundEngine.js';
import { initAnimations } from './animations/index.js';

function boot() {
  initInteractions();
  initSmoothScroll();
  initHoverEffects();
  initSoundUI();
  initInteractiveDepth();
  initAnimations();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
