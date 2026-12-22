# STILL BECOMING — Portfolio of Yunus Siddique

An animated paper-editorial personal storytelling portfolio built with **Astro**, **GSAP**, **GSAP ScrollTrigger**, **Vanilla JavaScript**, and **modular CSS**.

## Run Locally

```bash
npm install
npm run dev
```

Build for static deployment (GitHub Pages, Netlify, Vercel):

```bash
npm run build
npm run preview
```

## Where to Edit Everything (No Component Rewrites Needed)

| What you want to change | File to edit |
| :--- | :--- |
| Name, story copy, education, contact info, photo paths | `src/data/profile.js` |
| Add, edit, or remove projects | `src/data/projects.js` |
| Skills, current focus, learning philosophy | `src/data/skills.js` |
| Chapter titles, codes, opening lines | `src/data/chapters.js` |
| Colors, fonts, spacing, shadows | `src/styles/tokens.css` |
| Animation duration, speed, direction, triggers | `src/scripts/animations/config.js` |

## Adding Your Real Photos & Project Screenshots

Drop your real images into `public/photos/`:
- `cover-portrait.jpg`
- `person-candid.jpg`
- `person-workspace.jpg`
- `jashn-e-shadi.png`
- `college-management.png`

Then update `src: '/photos/...'` in `src/data/profile.js` and `image: '/photos/...'` in `src/data/projects.js`. The matte print frames automatically switch from archive mounts to your real photographs.

## How the Animations Work

All animations live inside `src/scripts/animations/` and read their timing from `config.js`:
- `hero.js` — Opens the cover title out of baseline masks, reveals metadata, and settles the portrait mount.
- `paperReveal.js` — Gently glides paper sheets upward, batches editorial text staggers, and draws horizontal ink rules left-to-right.
- `photoParallax.js` — Uncovers photo frames with a matte curtain `clip-path` and applies gentle desktop-only scroll parallax.
- `timelineDraw.js` — Scrubs the top terracotta bookmark bar and Chapter 02's vertical timeline spine to scroll progress.
- `index.js` — Uses `gsap.matchMedia()` so mobile devices stay light and `prefers-reduced-motion: reduce` respects user accessibility settings.
