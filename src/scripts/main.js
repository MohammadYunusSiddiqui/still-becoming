// ============================================================================
// src/scripts/main.js
// Clean modular entry point booting all living motion engines cleanly.
// ============================================================================

import { initInteractions } from './interactions.js';
import { initSmoothScroll } from './smoothScroll.js';
import { initAmbientMotion } from './ambientMotion.js';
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
  initAmbientMotion();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
