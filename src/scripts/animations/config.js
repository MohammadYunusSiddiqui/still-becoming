// ============================================================================
// src/scripts/animations/config.js
// Central animation settings — tweak duration, speed, direction, distance,
// and scroll triggers here without touching any animation logic files!
// ============================================================================

export const MOTION = {
  // Duration in seconds (lower = snappier, higher = calmer & more cinematic)
  duration: {
    fast: 0.45,
    base: 0.78,
    slow: 1.05,
    inkLine: 0.9,
  },

  // Easing curve (power3.out feels like paper gliding smoothly onto a desk)
  ease: 'power3.out',
  easeSoft: 'power2.out',

  // Distance in pixels elements travel while revealing
  distance: {
    heroTitleY: 36,     // vertical rise for "STILL BECOMING."
    heroItemY: 16,      // gentle rise for hero subtitle/buttons
    paperY: 28,         // vertical glide for paper sheets
    textY: 18,          // gentle rise for editorial paragraphs/items
  },

  // Subtle tilt in degrees that settles to 0 as paper lands
  tiltSettle: 1.2,

  // Delay (in seconds) between sibling text items
  stagger: 0.075,

  // How early animations trigger while scrolling
  // "top 88%" = starts when element top reaches 88% down the viewport
  triggerStart: 'top 88%',

  // Desktop-only image parallax movement (percent shift — keep gentle!)
  parallaxShift: 5,

  // Subtle paper lift scrub on photo mounts
  scrubSmoothing: 0.75,
};
