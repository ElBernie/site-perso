import type { Lang } from '../i18n/ui';

type L = Record<Lang, string>;

// Contenu de la page « Missions pro bono ».

export const proBonoWho: L[] = [
  { fr: 'Les associations et collectifs, en particulier à Douarnenez et en Bretagne, mais pas seulement.', en: 'Non-profits and community groups, especially in Douarnenez and Brittany, but not only.' },
  { fr: 'Les projets d’intérêt général : solidarité, culture, éducation, environnement, vie locale.', en: 'Public-interest projects: solidarity, culture, education, environment, local life.' },
  { fr: 'Les projets open source utiles au plus grand nombre.', en: 'Open-source projects that benefit many people.' },
];

export const proBonoWhat: { title: L; text: L }[] = [
  {
    title: { fr: 'Site web', en: 'Website' },
    text: {
      fr: 'Création ou refonte d’un site simple, rapide et facile à mettre à jour, pour présenter votre action.',
      en: 'Building or redesigning a simple, fast, easy-to-update website to showcase your work.',
    },
  },
  {
    title: { fr: 'Audit et visibilité', en: 'Audit and visibility' },
    text: {
      fr: 'Un regard technique sur votre site existant : performance, accessibilité, référencement, sécurité de base.',
      en: 'A technical review of your existing website: performance, accessibility, SEO, basic security.',
    },
  },
  {
    title: { fr: 'Outils et automatisation', en: 'Tools and automation' },
    text: {
      fr: 'Un petit outil interne, un formulaire ou une automatisation pour vous faire gagner du temps au quotidien.',
      en: 'A small internal tool, a form or an automation to save you time every day.',
    },
  },
  {
    title: { fr: 'Conseil', en: 'Advice' },
    text: {
      fr: 'Choisir un hébergement, une solution existante, ou savoir comment utiliser l’IA de façon raisonnable dans votre structure.',
      en: 'Choosing hosting or an off-the-shelf solution, or working out how to use AI sensibly in your organisation.',
    },
  },
];

export const proBonoSteps: { title: L; text: L }[] = [
  {
    title: { fr: 'Vous m’écrivez', en: 'You get in touch' },
    text: {
      fr: 'Quelques lignes sur votre structure, votre besoin et vos échéances suffisent.',
      en: 'A few lines about your organisation, your needs and your timeline are enough.',
    },
  },
  {
    title: { fr: 'On cadre ensemble', en: 'We scope it together' },
    text: {
      fr: 'Un échange pour préciser le besoin et vérifier que je peux vraiment vous aider.',
      en: 'A conversation to clarify the need and make sure I can genuinely help.',
    },
  },
  {
    title: { fr: 'Je réalise', en: 'I build it' },
    text: {
      fr: 'Sur mon temps libre, à un rythme convenu à l’avance, avec des points réguliers.',
      en: 'In my spare time, at a pace agreed in advance, with regular check-ins.',
    },
  },
  {
    title: { fr: 'Vous restez autonomes', en: 'You stay independent' },
    text: {
      fr: 'Je documente et je vous transmets tout le nécessaire pour faire vivre le projet sans moi.',
      en: 'I document everything and hand over what you need to keep the project going without me.',
    },
  },
];

export const proBonoLimits: L[] = [
  { fr: 'Ces missions se font sur mon temps libre : je ne peux en accepter qu’un petit nombre à la fois.', en: 'This work happens in my spare time, so I can only take on a few projects at once.' },
  { fr: 'Je privilégie les projets dont le périmètre est clair et limité dans le temps.', en: 'I favour projects with a clear scope and a limited timeframe.' },
  { fr: 'Je ne peux pas assurer d’astreinte ni de maintenance lourde sur le long terme.', en: 'I cannot provide on-call support or heavy long-term maintenance.' },
];
