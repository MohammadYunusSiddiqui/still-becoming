// =============================================================================
// src/data/skills.js
// Honest, grounded technical learning ledger — NO fake percentage bars or
// exaggerated "expert/advanced" labels. Update items as your proficiency grows.
// =============================================================================

export const SKILL_GROUPS = [
  {
    id: 'focus',
    stamp: 'PRIMARY FOCUS NOW',
    title: 'Rebuilding Practical JavaScript',
    note: 'Daily hands-on focus to write, read, dry-run, and debug without leaning blindly on AI.',
    tone: 'accent',
    items: [
      'Programming fundamentals',
      'Independent coding',
      'Problem-solving',
      'Debugging errors',
      'DOM Manipulation',
      'Asynchronous JavaScript & APIs',
      'Practical project development',
    ],
  },
  {
    id: 'foundations',
    stamp: 'CORE BACKGROUND',
    title: 'Working With Web Basics',
    note: 'Technologies part of my background and ongoing practice. Proficiency labels stay editable until verified independently.',
    tone: 'neutral',
    items: [
      'HTML',
      'CSS',
      'JavaScript',
      'DOM Manipulation',
      'Git & GitHub',
    ],
  },
  {
    id: 'learning',
    stamp: 'LEARNING TRACK',
    title: 'Exploring Gradually',
    note: 'Active learning alongside core web fundamentals.',
    tone: 'sage',
    items: [
      'Python (learning track)',
    ],
  },
  {
    id: 'roadmap',
    stamp: 'FUTURE ROADMAP',
    title: 'Next After Fundamentals',
    note: 'Kept intentionally for later—once JavaScript foundations feel solid.',
    tone: 'muted',
    items: [
      'React (future learning goal)',
    ],
  },
];

// Learning Philosophy — Chapter 02 ruled notebook section
export const LEARNING_PHILOSOPHY = {
  heading: 'How I Prefer to Learn',
  intro: 'No shortcuts, no rushing just to finish a video. Practical understanding comes from repeating the unglamorous steps:',
  habits: [
    { step: '01', label: 'Understanding concepts deeply before typing' },
    { step: '02', label: 'Writing code independently from a blank file' },
    { step: '03', label: 'Performing dry runs to trace logic step by step' },
    { step: '04', label: 'Practicing regularly, even in small sessions' },
    { step: '05', label: 'Debugging errors calmly instead of copying fixes' },
    { step: '06', label: 'Revising previously learned topics to keep them sharp' },
    { step: '07', label: 'Building real, useful projects that solve actual needs' },
  ],
};
