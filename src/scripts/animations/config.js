// ============================================================================
// src/scripts/animations/config.js
// Central animation settings — bold, kinetic, mechanical motion that stays
// silky smooth at 60fps. Tweak values here to customize feel & speed!
// ============================================================================

export const MOTION = {
  duration: {
    fast: 0.34,
    base: 0.58,
    slow: 0.78,
    inkLine: 0.75,
  },

  // Crisp mechanical easing (settles with subtle robotic precision)
  ease: 'power4.out',
  easeSnap: 'back.out(1.45)',
  easeSoft: 'power3.out',

  // Distance elements travel during mechanical entrance
  distance: {
    heroItemY: 20,
    paperY: 32,
    paperX: 44,        // horizontal slide on alternating track cards
    textY: 20,
  },

  // Subtle tilt in degrees settling flat
  tiltSettle: 2.0,

  // Stagger between sibling elements
  stagger: 0.06,

  // ScrollTrigger start threshold (triggers early so fast scroll stays crisp)
  triggerStart: 'top 93%',

  // Desktop parallax glide on photo plates (percent shift)
  parallaxShift: 8,

  scrubSmoothing: 0.55,
};
