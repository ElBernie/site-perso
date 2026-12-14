import type { Lang } from '../i18n/ui';

// Projets provisoires : remplacer par les vrais à l'étape 2.
export interface Project {
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  tags: string[];
  url?: string;
}

export const projects: Project[] = [
  {
    title: { fr: 'Projet exemple A', en: 'Sample project A' },
    description: {
      fr: 'Courte description du projet : le problème, ce que vous avez fait, le résultat.',
      en: 'Short project description: the problem, what you did, the outcome.',
    },
    tags: ['Astro', 'TypeScript'],
    url: 'https://github.com/ElBernie',
  },
  {
    title: { fr: 'Projet exemple B', en: 'Sample project B' },
    description: {
      fr: 'Un deuxième projet pour montrer la mise en page de la liste.',
      en: 'A second project to show how the list looks.',
    },
    tags: ['Design', 'Web'],
  },
  {
    title: { fr: 'Projet exemple C', en: 'Sample project C' },
    description: {
      fr: 'Un troisième projet, sans lien, pour varier les cas.',
      en: 'A third project, without a link, for variety.',
    },
    tags: ['Open source'],
  },
];
