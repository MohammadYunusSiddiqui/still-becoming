import { defineConfig } from 'astro/config';

// Astro config — static output configured for GitHub Pages deployment
export default defineConfig({
  site: 'https://mohammadyunussiddiqui.github.io',
  base: '/still-becoming',
  output: 'static',
});
