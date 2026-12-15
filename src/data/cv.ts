import type { Lang } from '../i18n/ui';

// Parcours, formation et compétences : page À propos, page CV et CV PDF.
export interface Entry {
  when: string; what: string; where: string; url?: string; note?: string;
  /** Version anonyme utilisée sur le CV du pack entreprises (aucun nom d'employeur). */
  cv?: { where?: string; note?: string };
}

export const cv: Record<Lang, { experience: Entry[]; education: Entry[]; skills: { group: string; items: string[] }[] }> = {
  fr: {
    experience: [
      {
        when: 'Depuis septembre 2026', what: 'Développeur web', where: 'Maison Cadiou', url: 'https://klosup.fr',
        note: 'Développement et évolution du site e-commerce klosup.fr, au sein d’un groupe breton spécialisé dans l’aménagement extérieur.',
        cv: { where: '', note: 'Développement et évolution d’un site e-commerce en production, en lien avec les équipes métier.' },
      },
      {
        when: '2020 – 2025', what: 'Développeur fullstack', where: 'Freelance',
        note: 'Conception d’applications web et mobiles de bout en bout : front-end React / Next.js, API REST et GraphQL en Node.js, bases de données, déploiement, noms de domaine, SEO et GEO (référencement par les IA).',
      },
    ],
    education: [
      { when: '2022 – 2023', what: 'Titre professionnel Développeur web et web mobile', where: 'O’Clock' },
      { when: 'En continu', what: 'Autoformation : Node.js, NestJS, Rust', where: 'Udemy, documentation et veille' },
      { when: '2014', what: 'Baccalauréat économique et social', where: 'Lycée Jean-Marie Le Bris, Douarnenez' },
    ],
    skills: [
      { group: 'Langages', items: ['TypeScript', 'JavaScript', 'Rust', 'Python (notions)'] },
      { group: 'Front-end', items: ['React', 'Next.js', 'TanStack', 'React Native'] },
      { group: 'Back-end', items: ['Node.js', 'NestJS', 'Express', 'Axum', 'REST', 'GraphQL', 'gRPC'] },
      { group: 'Données et infra', items: ['PostgreSQL', 'MongoDB', 'InfluxDB', 'Redis', 'Kafka', 'RabbitMQ', 'Docker'] },
      { group: 'IA', items: ['Claude Code', 'Agents de code', 'GEO'] },
      { group: 'Web', items: ['SEO', 'Déploiement', 'Noms de domaine'] },
      { group: 'Langues', items: ['Français', 'Anglais technique'] },
    ],
  },
  en: {
    experience: [
      {
        when: 'Since September 2026', what: 'Web developer', where: 'Maison Cadiou', url: 'https://klosup.fr',
        note: 'Building and improving the klosup.fr e-commerce site for a Breton group specialising in outdoor fittings.',
        cv: { where: '', note: 'Building and improving a live e-commerce site, working with business teams.' },
      },
      {
        when: '2020 – 2025', what: 'Full-stack developer', where: 'Freelance',
        note: 'End-to-end web and mobile applications: React / Next.js front ends, REST and GraphQL APIs in Node.js, databases, deployment, domain names, SEO and GEO (optimisation for AI search engines).',
      },
    ],
    education: [
      { when: '2022 – 2023', what: 'French state certification “Web and mobile web developer”', where: 'O’Clock' },
      { when: 'Ongoing', what: 'Self-study: Node.js, NestJS, Rust', where: 'Udemy, documentation and tech watch' },
      { when: '2014', what: 'Baccalauréat (economics and social sciences)', where: 'Lycée Jean-Marie Le Bris, Douarnenez' },
    ],
    skills: [
      { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Rust', 'Python (basics)'] },
      { group: 'Front end', items: ['React', 'Next.js', 'TanStack', 'React Native'] },
      { group: 'Back end', items: ['Node.js', 'NestJS', 'Express', 'Axum', 'REST', 'GraphQL', 'gRPC'] },
      { group: 'Data and infrastructure', items: ['PostgreSQL', 'MongoDB', 'InfluxDB', 'Redis', 'Kafka', 'RabbitMQ', 'Docker'] },
      { group: 'AI', items: ['Claude Code', 'Coding agents', 'GEO'] },
      { group: 'Web', items: ['SEO', 'Deployment', 'Domain names'] },
      { group: 'Spoken languages', items: ['French (native)', 'English (technical)'] },
    ],
  },
};
