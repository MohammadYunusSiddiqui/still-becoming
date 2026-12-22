// =============================================================================
// src/data/profile.js
// Central personal identity file for Yunus Siddique.
// Edit ANY text, link, photo path, or placeholder here—the entire portfolio
// updates automatically without editing any Astro component.
// =============================================================================

import coverPortraitImg from '../assets/photos/cover-portrait.jpg';
import personProfileImg from '../assets/photos/person-profile.jpg';
import personSmileImg from '../assets/photos/person-smile.jpg';

export const PROFILE = {
  // Core Identity
  fullName: 'Yunus Siddique',
  shortName: 'Yunus',
  projectTitle: 'STILL BECOMING',
  subtitle: 'A story of learning, creating, discovering, and becoming.',
  masthead: 'Portfolio Monograph · Edition 01',
  roleLine: 'Aspiring Web Developer, Independent Learner & Future Freelancer',
  primaryField: 'Computer Science & Web Development',

  // Location & Education (only verified information)
  educationLocation: 'Burhanpur, Madhya Pradesh, India',
  currentLocation: null, // Set e.g. 'Burhanpur, MP, India' once confirmed
  freelanceAvailability: null, // Set e.g. 'Preparing to take small projects soon'

  education: {
    degree: 'Diploma in Computer Science Engineering',
    institution: 'Jijamata Government Polytechnic, Burhanpur',
    period: '2021–2026',
  },

  // Real photos — cleaned & color-graded backgrounds, original face preserved
  photos: {
    coverPortrait: {
      src: coverPortraitImg.src,
      alt: 'Studio-lit portrait of Yunus Siddique',
      caption: 'Yunus Siddique — focused on rebuilding real fundamentals.',
      slotLabel: 'OPTIC 01 // PRIMARY',
      hint: 'src/assets/photos/cover-portrait.jpg',
      aspect: '3 / 4',
    },
    personPrimary: {
      src: personProfileImg.src,
      alt: 'Side profile of Yunus Siddique overlooking the city at dusk',
      caption: 'Looking ahead — slow, steady, intentional progress.',
      slotLabel: 'OPTIC 02 // PROFILE',
      hint: 'src/assets/photos/person-profile.jpg',
      aspect: '4 / 5',
    },
    personWorkspace: {
      src: personSmileImg.src,
      alt: 'Smiling portrait of Yunus Siddique in a white shirt',
      caption: 'Authentic over polished — always still becoming.',
      slotLabel: 'OPTIC 03 // CANDID',
      hint: 'src/assets/photos/person-smile.jpg',
      aspect: '4 / 3',
    },
  },

  // Chapter 01 — The Person
  personStory: {
    lead: 'I am Yunus Siddique—a Computer Science graduate from Burhanpur who is still in the middle of building his craft.',
    paragraphs: [
      'I care about how things work, how ideas become real interfaces on a screen, and how technology can solve everyday problems without feeling cold or complicated.',
      'You will not find inflated titles or years of agency claims here. My communication mixes Hindi and English naturally, I am gradually growing more comfortable on camera and sharing my journey openly, and I would rather show honest progress than pretend to be finished.',
      'Right now, I am focused on becoming a developer who genuinely understands every line he writes—calm, curious, independent, and practical.',
    ],
    pullQuote: 'I want to become someone who understands what he creates, not someone who simply copies code.',
    marginNote: 'Safar jaari hai — the journey stays honest.',
    traits: [
      'Continuous Learning',
      'Curiosity',
      'Creativity',
      'Self-Improvement',
      'Practical Thinking',
      'Independence',
      'Authenticity',
      'Problem-Solving',
    ],
  },

  // Chapter 02 — The Journey (Timeline entries)
  journeyTimeline: [
    {
      index: '01',
      period: '2021–2026',
      tag: 'EDUCATION',
      title: 'Diploma in Computer Science Engineering',
      place: 'Jijamata Government Polytechnic, Burhanpur',
      body: 'Built my foundation in Computer Science while exploring how programming languages, software, and the web actually fit together.',
      note: 'Where structured study met real curiosity.',
    },
    {
      index: '02',
      period: 'EXPLORING',
      tag: 'EXPERIMENTS',
      title: 'Learning, Building & Honest Gaps',
      place: 'Self-study & college projects',
      body: 'Tried different technologies, followed tutorials, and created real projects—some with AI assistance. Along the way there were breaks and gaps, and I realized watching tutorials alone never turns into real skill.',
      note: 'Progress is rarely a straight line.',
    },
    {
      index: '03',
      period: 'RIGHT NOW',
      tag: 'THE SHIFT',
      title: 'Rebuilding Practical JavaScript Ability',
      place: 'Independent practice',
      body: 'Instead of leaning entirely on AI-generated code, I am deliberately slowing down to understand logic, dry-run code, debug errors myself, and build confidence writing JavaScript from scratch.',
      note: 'Samajh kar likhna — understand first, build second.',
    },
  ],

  // Chapter 04 — The Future
  futureDirection: {
    lead: 'My long-term goal is simple to say and meaningful to earn: become an independent Web Developer and Freelancer.',
    body: 'I do not just want to collect programming languages on a checklist. I want to use technology to create useful websites and applications, solve real-world problems, understand what clients actually need, and deliver work I can stand behind completely.',
    pillars: [
      {
        index: '01',
        title: 'Build Useful Websites & Web Apps',
        detail: 'Turning real requirements into clean, responsive, understandable digital products.',
      },
      {
        index: '02',
        title: 'Work Directly With Real Clients',
        detail: 'Listening carefully, communicating honestly in Hindi or English, and solving practical problems.',
      },
      {
        index: '03',
        title: 'Deliver & Manage Independently',
        detail: 'From planning and coding to debugging and shipping—owning the complete process.',
      },
      {
        index: '04',
        title: 'Grow a Sustainable Freelance Path',
        detail: 'Step by step, improving through practical work and staying open to learning new tools like React.',
      },
    ],
    closingStatement: 'Every version of me is a work in progress. This is just the beginning.',
    marginNote: 'Abhi shuruaat hai.',
  },

  // Contact Information — fill in any null field whenever you are ready
  contact: {
    heading: 'Leave a note or say hello.',
    subtext:
      'Whether you are following my learning journey or thinking about a future website project, this space stays open for real conversations.',
    githubUrl: 'https://github.com/MohammadYunussiddiqui',
    githubLabel: 'github.com/MohammadYunussiddiqui',
    email: null,      // e.g. 'you@example.com'
    phone: null,      // e.g. '+91 XXXXX XXXXX'
    linkedin: null,   // e.g. 'https://linkedin.com/in/your-handle'
    instagram: null,  // e.g. 'https://instagram.com/your-handle'
  },

  // SEO metadata
  seo: {
    title: 'STILL BECOMING — Yunus Siddique | Aspiring Web Developer & Independent Learner',
    description:
      'An animated paper-editorial personal storytelling portfolio for Yunus Siddique — Computer Science graduate from Burhanpur, learning practical web development and building toward independent freelancing.',
  },
};
