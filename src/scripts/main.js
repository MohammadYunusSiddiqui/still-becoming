// ============================================================================
// src/scripts/main.js
// Single lightweight entry point — zero lag, native cursor, event-driven hover
// symbol effects, and distinct GPU-only GSAP scroll animations.
// ============================================================================

import { initInteractions } from './interactions.js';
import { initHoverEffects } from './hoverEffects.js';
import { initAnimations } from './animations/index.js';

function boot() {
  initInteractions();
  initHoverEffects();
  initAnimations();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
