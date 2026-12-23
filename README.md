# STILL BECOMING — Portfolio of Mohammad Yunus Siddiqui

[![Built with Astro](https://img.shields.io/badge/Astro-5-BC52EE?style=flat-square&logo=astro&logoColor=white)](https://astro.build)
[![Animated with GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?style=flat-square&logo=greensock&logoColor=black)](https://gsap.com)
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-222?style=flat-square&logo=githubpages&logoColor=white)](https://mohammadyunussiddiqui.github.io/still-becoming/)

An animated paper-editorial personal storytelling portfolio built with **Astro**, **GSAP**, **GSAP ScrollTrigger**, **Vanilla JavaScript**, and **modular CSS**.

## Highlights

- **Editorial Paper Aesthetic** — Tactile archive sheets, matte photo mounts, subtle ink rules, and clean typography (`Newsreader`, `Plus Jakarta Sans`, `JetBrains Mono`).
- **Lightweight Scroll Motion** — Baseline title masks, gentle paper reveals, curtain photo parallax, and scrubbed reading progress powered by `gsap.matchMedia()`.
- **Accessible by Default** — Respects `prefers-reduced-motion: reduce` and keeps mobile motion light.
- **Data-Driven Content** — Story copy, projects, skills, and chapters are separated under `src/data/` so updates require zero component rewrites.

## Live Demo

- **URL:** [mohammadyunussiddiqui.github.io/still-becoming](https://mohammadyunussiddiqui.github.io/still-becoming/) *(auto-deploys from `main` via GitHub Actions once Pages is enabled under **Settings → Pages → Source: GitHub Actions**)*

## Run Locally

```bash
npm install
npm run dev
```

Build and preview the static output:

```bash
npm run build
npm run preview
```

## Project Structure & Where to Edit

| What you want to change | File to edit |
| :--- | :--- |
| Name, story copy, education, contact info, portraits | `src/data/profile.js` |
| Add, edit, or remove project dossiers | `src/data/projects.js` |
| Skills, current focus, learning philosophy | `src/data/skills.js` |
| Chapter titles, codes, opening lines | `src/data/chapters.js` |
| Colors, fonts, spacing, shadows | `src/styles/tokens.css` |
| Animation duration, speed, direction, triggers | `src/scripts/animations/config.js` |
| GitHub Pages base URL & Astro config | `astro.config.mjs` |
| Deployment workflow | `.github/workflows/deploy.yml` |

## Photos & Project Screenshots

- **Portraits** are stored in `src/assets/photos/` (`cover-portrait.jpg`, `person-profile.jpg`) and imported directly in `src/data/profile.js` so Astro optimizes and bundles them automatically.
- **Project screenshots** can be placed in `public/photos/` (or `src/assets/photos/` for ES imports) and wired up in `src/data/projects.js`. Note: if placing files in `public/photos/`, prefix the URL with `import.meta.env.BASE_URL` (e.g. `` `${import.meta.env.BASE_URL}/photos/jashn-e-shadi.png` ``) so they resolve correctly under `/still-becoming/`.

## How the Animations Work

All animations live inside `src/scripts/animations/` and read their timing from `config.js`:

- `hero.js` — Opens the cover title out of baseline masks, reveals metadata, and settles the portrait mount.
- `paperReveal.js` — Gently glides paper sheets upward, batches editorial text staggers, and draws horizontal ink rules left-to-right.
- `photoParallax.js` — Uncovers photo frames with a matte curtain `clip-path` and applies gentle desktop-only scroll parallax.
- `timelineDraw.js` — Scrubs the top terracotta bookmark bar and Chapter 02's vertical timeline spine to scroll progress.
- `index.js` — Coordinates desktop/mobile rules via `gsap.matchMedia()` and honors `prefers-reduced-motion`.

## Author

- **Mohammad Yunus Siddiqui** — [GitHub](https://github.com/MohammadYunusSiddiqui) · [LinkedIn](https://www.linkedin.com/in/mohammad-yunus-siddiqui)
