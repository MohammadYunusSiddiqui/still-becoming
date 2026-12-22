// =============================================================================
// src/data/projects.js
// Data-driven project dossiers for Chapter 03 — THE CREATION.
//
// HOW TO ADD A NEW PROJECT:
// Copy one object below, give it a new `id`, `number`, `title`, links, and
// real screenshot path (e.g. '/photos/my-project.png'). Chapter 03 renders
// it automatically as a new animated paper dossier!
//
// NOTE: Only verified facts are filled in. Do NOT add unverified tech stacks,
// features, or fake metrics—replace `null` fields once confirmed.
// =============================================================================

export const PROJECTS = [
  {
    id: 'jashn-e-shadi',
    number: '01',
    title: 'Jashn-e-Shadi',
    category: 'Wedding-Related Website',
    statusType: 'live', // 'live' or 'github-only'
    statusLabel: 'LIVE WEBSITE',
    aiAssisted: true,
    summary:
      'A real wedding-related website created for a relative—one of my early steps in turning web concepts into something shared with real people.',
    purpose: 'Created for a relative’s wedding celebration.',
    contribution: 'Add your specific personal contribution here once reviewed (editable in src/data/projects.js).',
    recognition: null,
    // Keep empty until verified directly from the repository/live code
    technologies: [],
    techPendingNote: 'Technologies left blank intentionally — confirm exact stack in src/data/projects.js.',
    // Drop a real screenshot into public/photos/jashn-e-shadi.png and set image below
    image: null,
    imageAlt: 'Screenshot of the Jashn-e-Shadi wedding website',
    imagePlaceholderTitle: 'Jashn-e-Shadi',
    imagePlaceholderNote: 'Real screenshot slot · Add public/photos/jashn-e-shadi.png',
    liveUrl: 'https://mohammadyunussiddiqui.github.io/Jashn-e-Shadi/',
    githubUrl: null,
    primaryCtaLabel: 'Visit Live Website',
    marginNote: 'Real project for real people.',
  },
  {
    id: 'college-management-system',
    number: '02',
    title: 'College Management System',
    category: 'Major College Project',
    statusType: 'github-only', // clearly distinct from live projects
    statusLabel: 'GITHUB ONLY · NOT LIVE',
    aiAssisted: true,
    summary:
      'Built as my major college project during my Computer Science diploma. While not currently deployed live, the source repository is publicly available on GitHub.',
    purpose: 'Major academic project for Diploma in Computer Science Engineering.',
    contribution: 'Add your specific personal contribution here once reviewed (editable in src/data/projects.js).',
    recognition: 'Appreciated by the external examiner during college evaluation.',
    technologies: [],
    techPendingNote: 'Technologies left blank intentionally — confirm exact stack in src/data/projects.js.',
    image: null,
    imageAlt: 'Screenshot of the College Management System project',
    imagePlaceholderTitle: 'College Management System',
    imagePlaceholderNote: 'Real screenshot slot · Add public/photos/college-management.png',
    liveUrl: null,
    githubUrl: 'https://github.com/MohammadYunussiddiqui/College-management-system',
    primaryCtaLabel: 'Inspect GitHub Repository',
    marginNote: 'Appreciated by external examiner.',
  },
];

// Quiet closing card for Chapter 03 showing honest future expansion
export const NEXT_PROJECT_SHEET = {
  number: '03',
  stamp: 'BLANK PAGE · IN PROGRESS',
  title: 'What I Build Next',
  body: 'This paper sheet is intentionally reserved for the projects I write, understand, and debug independently as I strengthen my practical JavaScript skills.',
  hint: 'Add your next project inside src/data/projects.js to replace this blank page.',
};
