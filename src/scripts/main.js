// ============================================================================
// src/scripts/main.js
// Single entry point: UI interactions, interactive pointer/tap light engine,
// and GSAP ScrollTrigger kinetic animations.
// ============================================================================

import { initInteractions } from './interactions.js';
import { initPointerLight } from './pointerLight.js';
import { initAnimations } from './animations/index.js';

function boot() {
  initInteractions();
  initPointerLight();
  initAnimations();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
