// =============================================================================
// src/data/profile.js
// Central personal identity file for Yunus Siddique.
// Unavailable contact fields stay `null` and are automatically hidden on the
// website so no empty placeholders or broken links ever appear.
// =============================================================================

import coverPortraitJpg from '../assets/photos/cover-portrait.jpg';
import coverPortrait520 from '../assets/photos/optimized/cover-portrait-520.webp';
import coverPortrait864 from '../assets/photos/optimized/cover-portrait-864.webp';

import personProfileJpg from '../assets/photos/person-profile.jpg';
import personProfile480 from '../assets/photos/optimized/person-profile-480.webp';
import personProfile820 from '../assets/photos/optimized/person-profile-820.webp';

export const PROFILE = {
  fullName: 'Yunus Siddique',
  shortName: 'Yunus',
  projectTitle: 'STILL BECOMING',
  subtitle: 'A story of learning, creating, discovering, and becoming.',
  roleLine: 'Aspiring Web Developer & Independent Learner',
  primaryField: 'Computer Science & Web Development',

  // Education & location (verified facts only)
  educationLocation: 'Burhanpur, Madhya Pradesh, India',
  currentLocation: null,       // Fill in if different from education background
  freelanceAvailability: null, // Fill in when ready to accept client work

  education: {
    degree: 'Diploma in Computer Science Engineering',
    institution: 'Jijamata Government Polytechnic, Burhanpur',
    period: '2021–2026',
  },

  // Responsive real photos (original JPGs preserved as fallback alongside WebP)
  photos: {
    coverPortrait: {
      fallback: coverPortraitJpg.src,
      srcsetWebp: `${coverPortrait520.src} 520w, ${coverPortrait864.src} 864w`,
      sizes: '(min-width: 960px) 42vw, 100vw',
      width: 864,
      height: 1152,
      alt: 'Studio-lit portrait of Yunus Siddique',
      label: 'OPTIC 01 // PORTRAIT',
    },
    personPrimary: {
      fallback: personProfileJpg.src,
      srcsetWebp: `${personProfile480.src} 480w, ${personProfile820.src} 820w`,
      sizes: '(min-width: 900px) 38vw, 100vw',
      width: 820,
      height: 1026,
      alt: 'Side profile of Yunus Siddique overlooking the city at dusk',
      label: 'OPTIC 02 // PROFILE',
    },
  },

  // Section 01 — The Person (tightened ~25%, honest & human)
  personStory: {
    lead: "I'm Yunus Siddique, with a background in Computer Science and a growing interest in web development.",
    paragraphs: [
      "I enjoy turning ideas into useful digital experiences. Right now, I'm strengthening my JavaScript skills through hands-on coding, debugging, and small projects.",
      'I speak naturally in a mix of Hindi and English, and I value honest progress over inflated claims.',
    ],
    interests: 'Web Development, Technology & Practical Problem-Solving',
    currentFocus: 'Rebuilding practical JavaScript coding ability',
    languages: 'Hindi & English',
    traits: ['Curiosity', 'Self-Improvement', 'Practical Thinking', 'Independence', 'Authenticity'],
    pullQuote:
      'I want to become someone who understands what he creates, not someone who simply copies code.',
    manifestoTitle: 'Building slowly beats pretending fast.',
    manifestoBody:
      'AI assistance helped me explore what projects can become. Now I am doing the hands-on work—tracing logic, fixing errors, and learning to build independently.',
  },

  // Section 02 — The Journey (3 concise central milestones)
  journeyTimeline: [
    {
      index: '01',
      period: '2021–2026',
      tag: 'EDUCATION',
      title: 'Diploma in Computer Science Engineering',
      place: 'Jijamata Government Polytechnic, Burhanpur',
      body: 'Built my academic foundation in Computer Science and discovered how software and websites come together.',
    },
    {
      index: '02',
      period: 'EXPLORING',
      tag: 'EXPERIMENTS',
      title: 'Learning, Building & Honest Gaps',
      place: 'Self-study & college projects',
      body: 'Explored technologies, built projects with AI assistance, and faced breaks in learning—realizing tutorials alone never become real skill.',
    },
    {
      index: '03',
      period: 'RIGHT NOW',
      tag: 'CURRENT SHIFT',
      title: 'Rebuilding Practical JavaScript Ability',
      place: 'Independent practice',
      body: 'Focusing on hands-on coding, dry runs, debugging, and small projects to gain confidence writing JavaScript independently.',
    },
  ],

  // Section 05 — The Future (concise direction + 4 goals)
  futureDirection: {
    lead: 'I want to become an independent web developer, building useful websites and applications for real people.',
    body: 'My focus is simple: understand the problem, build a practical solution, and deliver work I can stand behind.',
    pillars: [
      {
        index: '01',
        title: 'Build Useful Products',
        detail: 'Create clean, responsive websites and web apps that solve real needs.',
      },
      {
        index: '02',
        title: 'Work With Real Clients',
        detail: 'Understand requirements clearly and communicate honestly in Hindi or English.',
      },
      {
        index: '03',
        title: 'Deliver Independently',
        detail: 'Own planning, coding, debugging, and shipping from start to finish.',
      },
      {
        index: '04',
        title: 'Grow Step by Step',
        detail: 'Build a sustainable freelance path while steadily learning new tools.',
      },
    ],
    closingStatement:
      'Every version of me is a work in progress. This is just the beginning.',
  },

  // Contact Information — ONLY non-null verified entries are rendered on the site
  contact: {
    heading: 'Leave a note or say hello.',
    subtext:
      'Open to genuine conversations about web development, learning, and future projects.',
    githubUrl: 'https://github.com/MohammadYunussiddiqui',
    githubLabel: 'github.com/MohammadYunussiddiqui',
    email: null,
    phone: null,
    linkedin: null,
    instagram: null,
  },

  seo: {
    title: 'STILL BECOMING — Yunus Siddique | Aspiring Web Developer',
    description:
      'Personal storytelling portfolio of Yunus Siddique — Computer Science diploma graduate from Burhanpur strengthening practical JavaScript and web development skills.',
  },
};
