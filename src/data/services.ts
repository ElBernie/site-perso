import type { Lang } from '../i18n/ui';

type L = Record<Lang, string>;

// Les trois blocs « Ce que je fais » de l'accueil.
export const services: { icon: 'web' | 'server' | 'ai'; title: L; text: L; href?: string }[] = [
  {
    icon: 'web',
    title: { fr: 'Applications web de bout en bout', en: 'End-to-end web applications' },
    text: {
      fr: 'Interfaces React et Next.js, API Node.js, bases de données, déploiement et référencement : je prends en charge un produit de la conception à la production.',
      en: 'React and Next.js interfaces, Node.js APIs, databases, deployment and SEO: I take a product from design to production.',
    },
  },
  {
    icon: 'server',
    title: { fr: 'Back-end performant en Rust', en: 'High-performance Rust back ends' },
    text: {
      fr: 'Services asynchrones avec Axum et Tokio, files de traitement, pilotage de navigateurs headless : du back-end fiable pour les charges exigeantes.',
      en: 'Asynchronous services with Axum and Tokio, job queues, headless browser automation: reliable back ends for demanding workloads.',
    },
  },
  {
    icon: 'ai',
    title: { fr: 'Développement assisté par l’IA', en: 'AI-assisted development' },
    text: {
      fr: 'Des agents de code intégrés à mon quotidien, avec des règles claires de relecture et de test, pour livrer plus vite sans sacrifier la qualité.',
      en: 'Coding agents built into my daily workflow, with clear review and testing rules, to ship faster without sacrificing quality.',
    },
    href: '/ai',
  },
];
