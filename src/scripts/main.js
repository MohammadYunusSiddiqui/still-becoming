// ============================================================================
// src/scripts/main.js
// Single entry point imported by StoryLayout.astro.
// Starts custom Vanilla JS interactions first, then GSAP scroll animations.
// ============================================================================

import { initInteractions } from './interactions.js';
import { initAnimations } from './animations/index.js';

function boot() {
  initInteractions();
  initAnimations();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
