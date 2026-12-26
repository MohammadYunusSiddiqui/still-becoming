// =============================================================================
// src/data/skills.js
// Truthful, concise learning ledger — NO fake proficiency bars or duplicate items.
// Organized into exactly 3 categories matching my current stage.
// =============================================================================

export const SKILL_GROUPS = [
  {
    id: 'practicing',
    label: 'Currently Practicing',
    title: 'JavaScript & Problem Solving',
    note: 'Daily hands-on focus through independent coding and debugging.',
    tone: 'accent',
    items: [
      'JavaScript',
      'DOM',
      'Debugging',
      'Asynchronous JavaScript',
      'APIs',
    ],
  },
  {
    id: 'foundations',
    label: 'Working With',
    title: 'Web Foundations',
    note: 'Core technologies used across my learning and projects.',
    tone: 'neutral',
    items: [
      'HTML',
      'CSS',
      'Git',
      'GitHub',
    ],
  },
  {
    id: 'next',
    label: 'Exploring / Learning Next',
    title: 'Learning Next',
    note: 'Kept intentionally on my roadmap after strengthening JS fundamentals.',
    tone: 'muted',
    items: [
      'Python',
      'React, after building JavaScript fundamentals',
    ],
  },
];

// Compact 4-principle learning approach (Section 02 — no repetition)
export const LEARNING_PHILOSOPHY = {
  heading: 'How I Prefer to Learn',
  principles: [
    { step: '01', label: 'Understand concepts before using them.' },
    { step: '02', label: 'Write code independently.' },
    { step: '03', label: 'Practice dry runs and debugging.' },
    { step: '04', label: 'Build small, useful projects.' },
  ],
};
