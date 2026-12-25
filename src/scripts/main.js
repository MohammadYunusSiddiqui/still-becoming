// ============================================================================
// src/scripts/main.js
// Lightweight single entry point:
// UI interactions + hover symbol/decode effects + Web Audio sound engine +
// GSAP ScrollTrigger preloader, split hero & pinned works choreography.
// ============================================================================

import { initInteractions } from './interactions.js';
import { initHoverEffects } from './hoverEffects.js';
import { initSoundUI } from './soundEngine.js';
import { initAnimations } from './animations/index.js';

function boot() {
  initInteractions();
  initHoverEffects();
  initSoundUI();
  initAnimations();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
