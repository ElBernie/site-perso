import type { Lang } from '../i18n/ui';

type L = Record<Lang, string>;

// Contenu du pack entreprises (page /companies et page CV).
// Les interrupteurs qui l'affichent ou le masquent sont dans src/config.ts.

/** Accroche du CV et de la page CV. */
export const cvSummary: L = {
  fr: 'Développeur fullstack autodidacte, titulaire du titre professionnel Développeur web et web mobile. Je conçois des applications web de bout en bout, en TypeScript côté interface et en Node.js ou Rust côté serveur, et j’intègre les agents de code IA à mon quotidien avec des règles claires de relecture et de test.',
  en: 'Self-taught full-stack developer, holder of the French state certification “Web and mobile web developer”. I build web applications end to end, with TypeScript on the front end and Node.js or Rust on the server, and I use AI coding agents daily with clear review and testing rules.',
};

// ——— Recrutement ———

/** Le poste recherché. Ajustez librement : chaque ligne est un élément de liste. */
export const lookingFor: { label: L; value: L }[] = [
  { label: { fr: 'Poste', en: 'Role' }, value: { fr: 'Développeur fullstack ou back-end', en: 'Full-stack or back-end developer' } },
  { label: { fr: 'Contrat', en: 'Contract' }, value: { fr: 'CDI de préférence', en: 'Permanent position preferred' } },
  { label: { fr: 'Lieu', en: 'Location' }, value: { fr: 'Finistère, ou télétravail partout en France', en: 'Finistère (Brittany), or remote anywhere in France' } },
  { label: { fr: 'Technologies', en: 'Technologies' }, value: { fr: 'TypeScript, React, Node.js, Rust', en: 'TypeScript, React, Node.js, Rust' } },
];

export const strengths: { title: L; text: L }[] = [
  {
    title: { fr: 'Autonome de bout en bout', en: 'Autonomous end to end' },
    text: {
      fr: 'Cinq ans de projets menés seul, de l’échange avec le client jusqu’à la mise en production : je sais avancer sans être tenu par la main, et rendre compte de mon travail.',
      en: 'Five years of projects run on my own, from client conversations to production: I can move forward without hand-holding, and report clearly on my work.',
    },
  },
  {
    title: { fr: 'Polyvalent, avec une vraie profondeur', en: 'Versatile, with real depth' },
    text: {
      fr: 'À l’aise sur l’interface comme sur le serveur, avec une spécialité en back-end performant en Rust (Axum, Tokio, pilotage de navigateurs headless).',
      en: 'Comfortable on both the front end and the server, with a speciality in high-performance Rust back ends (Axum, Tokio, headless browser automation).',
    },
  },
  {
    title: { fr: 'L’IA, avec méthode', en: 'AI, with method' },
    text: {
      fr: 'J’utilise Claude Code chaque jour, avec des règles de relecture et de test qui protègent la qualité du code. Je peux aider une équipe à adopter ces pratiques.',
      en: 'I use Claude Code every day, with review and testing rules that protect code quality. I can help a team adopt these practices.',
    },
  },
  {
    title: { fr: 'Le souci du résultat visible', en: 'Focused on visible results' },
    text: {
      fr: 'Performance, accessibilité, référencement classique et par les IA (SEO et GEO) : je pense au site tel que le voient les utilisateurs et les moteurs.',
      en: 'Performance, accessibility, classic and AI search optimisation (SEO and GEO): I think about the site as users and search engines see it.',
    },
  },
];

/** Études de cas : contexte, approche, résultat. Sans chiffres confidentiels. */
export const caseStudies: { title: L; context: L; approach: L; result: L; tags: string[] }[] = [
  {
    title: { fr: 'Une API de génération de PDF en Rust', en: 'A PDF generation API in Rust' },
    context: {
      fr: 'Produire des factures, contrats et rapports fidèles à leur modèle HTML, à grande échelle, avec un hébergement européen.',
      en: 'Producing invoices, contracts and reports that faithfully match their HTML template, at scale, with European hosting.',
    },
    approach: {
      fr: 'Une API Axum, une file de jobs asynchrone et un pool de navigateurs Chromium pilotés par chromiumoxide, avec clés d’API, webhooks et stockage des documents.',
      en: 'An Axum API, an asynchronous job queue and a pool of Chromium browsers driven by chromiumoxide, with API keys, webhooks and document storage.',
    },
    result: {
      fr: 'Un moteur de rendu robuste, réutilisant le travail mené sur mon scraper headless, et une architecture pensée pour monter en charge.',
      en: 'A robust rendering engine, building on my headless scraper work, and an architecture designed to scale.',
    },
    tags: ['Rust', 'Axum', 'Chromium', 'PostgreSQL', 'Redis'],
  },
  {
    title: { fr: 'Un site e-commerce en production', en: 'A production e-commerce site' },
    context: {
      fr: 'Chez Maison Cadiou, faire évoluer klosup.fr, le site e-commerce d’un groupe breton spécialisé dans l’aménagement extérieur.',
      en: 'At Maison Cadiou, improving klosup.fr, the e-commerce site of a Breton group specialising in outdoor fittings.',
    },
    approach: {
      fr: 'Développement de nouvelles fonctionnalités et amélioration de l’existant, en lien avec les équipes métier, sur un site en activité.',
      en: 'Building new features and improving existing ones, working with business teams, on a live site.',
    },
    result: {
      fr: 'Une expérience concrète du travail en équipe sur un produit qui vend tous les jours.',
      en: 'Hands-on experience of teamwork on a product that sells every day.',
    },
    tags: ['E-commerce', 'Web'],
  },
  {
    title: { fr: 'Ce site, conçu avec un agent de code', en: 'This site, built with a coding agent' },
    context: {
      fr: 'Un site personnel bilingue, rapide et bien référencé, construit à partir de rien.',
      en: 'A bilingual, fast and well-indexed personal site, built from scratch.',
    },
    approach: {
      fr: 'Astro, déploiement continu, données structurées, sitemap, RSS et llms.txt. Chaque changement est proposé par Claude Code en pull request, que je relis avant de fusionner.',
      en: 'Astro, continuous deployment, structured data, sitemap, RSS and llms.txt. Every change is proposed by Claude Code as a pull request, which I review before merging.',
    },
    result: {
      fr: 'Un site indexé, sans dette technique visible, et une démonstration de ma façon de travailler avec l’IA.',
      en: 'An indexed site with no visible technical debt, and a showcase of how I work with AI.',
    },
    tags: ['Astro', 'SEO', 'GEO', 'Claude Code'],
  },
];

// ——— Prestations ———

export const offers: { title: L; text: L; includes: L[] }[] = [
  {
    title: { fr: 'Site vitrine', en: 'Showcase website' },
    text: {
      fr: 'Un site rapide, bien référencé et facile à mettre à jour pour présenter votre activité.',
      en: 'A fast, well-indexed, easy-to-update website to present your business.',
    },
    includes: [
      { fr: 'Conception et intégration', en: 'Design and build' },
      { fr: 'Référencement SEO et GEO', en: 'SEO and GEO' },
      { fr: 'Mise en ligne et nom de domaine', en: 'Launch and domain name' },
    ],
  },
  {
    title: { fr: 'Application web sur mesure', en: 'Custom web application' },
    text: {
      fr: 'Un outil métier, un espace client ou un produit SaaS, de l’architecture à la mise en production.',
      en: 'A business tool, a customer portal or a SaaS product, from architecture to production.',
    },
    includes: [
      { fr: 'React / Next.js et Node.js', en: 'React / Next.js and Node.js' },
      { fr: 'Base de données et API', en: 'Database and API' },
      { fr: 'Déploiement et documentation', en: 'Deployment and documentation' },
    ],
  },
  {
    title: { fr: 'Back-end et API en Rust', en: 'Rust back ends and APIs' },
    text: {
      fr: 'Des services performants pour les charges exigeantes : traitement asynchrone, génération de documents, automatisation de navigateurs.',
      en: 'High-performance services for demanding workloads: asynchronous processing, document generation, browser automation.',
    },
    includes: [
      { fr: 'Axum et Tokio', en: 'Axum and Tokio' },
      { fr: 'Files de jobs et webhooks', en: 'Job queues and webhooks' },
      { fr: 'Chromium headless', en: 'Headless Chromium' },
    ],
  },
  {
    title: { fr: 'Audit et accompagnement', en: 'Audit and guidance' },
    text: {
      fr: 'Un regard extérieur sur votre site ou votre code, ou un accompagnement pour intégrer les agents de code IA dans votre équipe.',
      en: 'An outside view of your site or codebase, or support to bring AI coding agents into your team.',
    },
    includes: [
      { fr: 'Performance, accessibilité, SEO et GEO', en: 'Performance, accessibility, SEO and GEO' },
      { fr: 'Revue de code et d’architecture', en: 'Code and architecture review' },
      { fr: 'Pratiques IA pour développeurs', en: 'AI practices for developers' },
    ],
  },
];

export const offerSteps: { title: L; text: L }[] = [
  { title: { fr: 'Vous m’écrivez', en: 'You get in touch' }, text: { fr: 'Votre besoin, votre contexte et vos échéances, en quelques lignes.', en: 'Your needs, your context and your timeline, in a few lines.' } },
  { title: { fr: 'Devis', en: 'Quote' }, text: { fr: 'Après un échange, je vous envoie un devis détaillé, gratuit et sans engagement.', en: 'After a conversation, I send you a detailed quote, free and with no commitment.' } },
  { title: { fr: 'Réalisation', en: 'Delivery' }, text: { fr: 'Des livraisons régulières que vous pouvez tester, et des points d’étape convenus à l’avance.', en: 'Regular deliveries you can test, and check-ins agreed in advance.' } },
  { title: { fr: 'Transmission', en: 'Handover' }, text: { fr: 'Code, accès et documentation vous appartiennent : vous restez libres de la suite.', en: 'The code, access and documentation are yours: you stay free to choose what comes next.' } },
];
