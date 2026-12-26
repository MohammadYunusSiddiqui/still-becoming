// =============================================================================
// src/data/projects.js
// Real verified projects only. Do not add unverified tech stacks or fake live URLs.
// Drop real screenshots into public/photos/ and set `image: '/photos/...'`.
// =============================================================================

export const PROJECTS = [
  {
    id: 'jashn-e-shadi',
    number: '01',
    title: 'Jashn-e-Shadi',
    category: 'Wedding Website',
    statusType: 'live',
    statusLabel: 'Live Website',
    aiAssisted: true,
    summary:
      'A wedding-related website created for a relative—an early step in building something shared with real people.',
    purpose: 'Created for a relative’s wedding celebration.',
    recognition: null,
    technologies: [], // Add only verified technologies once confirmed
    image: null,
    imageAlt: 'Screenshot of the Jashn-e-Shadi website',
    imageSlotText: 'Screenshot slot — replace with real project capture',
    imageSlotHint: 'public/photos/jashn-e-shadi.png',
    liveUrl: 'https://mohammadyunussiddiqui.github.io/Jashn-e-Shadi/',
    githubUrl: null,
    liveLabel: 'View Live Website',
    sourceLabel: 'View Source Code',
  },
  {
    id: 'college-management-system',
    number: '02',
    title: 'College Management System',
    category: 'Major College Project',
    statusType: 'github-only',
    statusLabel: 'GitHub Only · Not Live',
    aiAssisted: true,
    summary:
      'Built as my major college project during my Computer Science diploma. Not currently deployed live; source repository is public on GitHub.',
    purpose: 'Major academic project for Diploma in CSE.',
    recognition: 'Appreciated by the external examiner during college evaluation.',
    technologies: [], // Add only verified technologies once confirmed
    image: null,
    imageAlt: 'Screenshot of the College Management System project',
    imageSlotText: 'Screenshot slot — replace with real project capture',
    imageSlotHint: 'public/photos/college-management.png',
    liveUrl: null,
    githubUrl: 'https://github.com/MohammadYunussiddiqui/College-management-system',
    liveLabel: 'View Live Website',
    sourceLabel: 'View Source Code',
  },
];

export const NEXT_PROJECT_SLOT = {
  number: '03',
  statusLabel: 'In Progress',
  title: 'Next Independent Build',
  summary:
    'Reserved for the projects I write, understand, and debug independently as I strengthen practical JavaScript.',
};
