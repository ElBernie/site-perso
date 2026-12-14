// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Site servi sur GitHub Pages avec le domaine perso (public/CNAME) : https://bernardarroues.dev/
export default defineConfig({
  site: 'https://bernardarroues.dev',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr-FR', en: 'en-GB', br: 'br-FR' } },
      filter: (page) => !page.includes('/404'),
    }),
  ],
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark-dimmed' } },
  },
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en', 'br'],
    routing: { prefixDefaultLocale: false },
  },
});
