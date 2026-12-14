import type { Lang } from '../i18n/ui';

export interface Project {
  title: Record<Lang, string>;
  status?: Record<Lang, string>;
  description: Record<Lang, string>;
  tags: string[];
  url?: string;
}

export const projects: Project[] = [
  {
    title: { fr: 'API de génération de PDF', en: 'PDF generation API' },
    status: { fr: 'En cours', en: 'In progress' },
    description: {
      fr: 'Une API qui transforme des templates HTML et des données JSON en PDF (factures, contrats, rapports), hébergée en Europe. Le cœur est écrit en Rust : API Axum, file de jobs asynchrone et pool de navigateurs Chromium pilotés par chromiumoxide, avec gestion des clés d’API, webhooks et stockage des documents.',
      en: 'An API that turns HTML templates and JSON data into PDFs (invoices, contracts, reports), hosted in Europe. The core is written in Rust: an Axum API, an asynchronous job queue and a pool of Chromium browsers driven by chromiumoxide, with API key management, webhooks and document storage.',
    },
    tags: ['Rust', 'Axum', 'Chromium', 'PostgreSQL', 'Redis', 'React'],
  },
  {
    title: { fr: 'PulseKit', en: 'PulseKit' },
    status: { fr: 'En pause', en: 'On hold' },
    description: {
      fr: 'Un service de monitoring pour applications web, pensé comme une plateforme SaaS. J’en ai conçu l’architecture complète (traitement asynchrone avec Redis Streams, déploiement auto-hébergé avec Coolify) avant de mettre le projet en pause pour me concentrer sur l’API PDF.',
      en: 'A monitoring service for web applications, designed as a SaaS platform. I designed its full architecture (asynchronous processing with Redis Streams, self-hosted deployment with Coolify) before putting it on hold to focus on the PDF API.',
    },
    tags: ['Rust', 'TypeScript', 'Redis', 'Docker'],
  },
  {
    title: { fr: 'Scraper web headless', en: 'Headless web scraper' },
    description: {
      fr: 'Un outil qui pilote un navigateur Chrome sans interface via le protocole DevTools pour capturer des pages web et en extraire le contenu (captures d’écran, conversion en Markdown). Il a servi de base technique au moteur de rendu de l’API PDF.',
      en: 'A tool that drives headless Chrome through the DevTools protocol to capture web pages and extract their content (screenshots, Markdown conversion). It became the technical foundation of the PDF API’s rendering engine.',
    },
    tags: ['Rust', 'Chrome DevTools Protocol'],
  },
  {
    title: { fr: 'Ce site', en: 'This website' },
    description: {
      fr: 'Mon site personnel, bilingue français et anglais, construit avec Astro et déployé automatiquement. Un soin particulier est apporté au référencement classique comme à celui des moteurs d’IA (SEO et GEO) : données structurées, sitemap, flux RSS et fichier llms.txt. Il a été conçu et fait évoluer avec Claude Code, chaque changement passant par une pull request que je relis.',
      en: 'My personal website, bilingual in French and English, built with Astro and deployed automatically. It pays close attention to both classic search and AI search engines (SEO and GEO): structured data, sitemap, RSS feed and an llms.txt file. It was built and iterated on with Claude Code, every change going through a pull request that I review.',
    },
    tags: ['Astro', 'TypeScript', 'SEO', 'GEO', 'Claude Code'],
    url: 'https://bernardarroues.dev',
  },
];
