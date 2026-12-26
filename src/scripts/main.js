// ============================================================================
// src/scripts/main.js
// Clean modular entry point:
// interactions + hover symbol decode + interactive depth/3D/clock/accordion +
// Web Audio sound engine + GSAP ScrollTrigger animations.
// ============================================================================

import { initInteractions } from './interactions.js';
import { initHoverEffects } from './hoverEffects.js';
import { initInteractiveDepth } from './interactiveDepth.js';
import { initSoundUI } from './soundEngine.js';
import { initAnimations } from './animations/index.js';

function boot() {
  initInteractions();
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
