// @ts-check
import { defineConfig } from 'astro/config';

// Site servi sur GitHub Pages : https://elbernie.github.io/site-perso/
// Avec un domaine perso plus tard : mettre `site` sur le domaine et retirer `base`.
export default defineConfig({
  site: 'https://elbernie.github.io',
  base: '/site-perso',
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark-dimmed' } },
  },
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
