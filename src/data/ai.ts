import type { Lang } from '../i18n/ui';

type L = Record<Lang, string>;
export interface Item { title: L; text: L }

// Contenu de la page « Ma pratique de l'IA ».

export const aiUses: Item[] = [
  {
    title: { fr: 'Déléguer les tâches bien cadrées', en: 'Delegating well-scoped tasks' },
    text: {
      fr: 'Refactorisations, migrations, écriture de tests, code répétitif : je décris précisément le résultat attendu et je laisse l’agent produire une première version, que je relis ensuite comme une contribution d’un collègue.',
      en: 'Refactorings, migrations, writing tests, boilerplate: I describe the expected outcome precisely and let the agent produce a first version, which I then review like a contribution from a colleague.',
    },
  },
  {
    title: { fr: 'Explorer une base de code', en: 'Exploring a codebase' },
    text: {
      fr: 'Pour prendre en main un projet existant ou retrouver où une logique est implémentée, l’agent lit le code à ma place et me rend une synthèse que je vérifie dans les fichiers.',
      en: 'To get to grips with an existing project or find where some logic lives, the agent reads the code for me and returns a summary that I check against the files.',
    },
  },
  {
    title: { fr: 'Prototyper et comparer des pistes', en: 'Prototyping and comparing options' },
    text: {
      fr: 'Avant un choix d’architecture, je fais prototyper plusieurs approches pour les comparer sur du concret plutôt que sur des intuitions.',
      en: 'Before an architecture decision, I have several approaches prototyped so I can compare them on real code rather than gut feeling.',
    },
  },
  {
    title: { fr: 'Relire et documenter', en: 'Reviewing and documenting' },
    text: {
      fr: 'Une seconde lecture automatique d’un diff avant revue, la rédaction d’une description de pull request ou d’une documentation : autant de tâches où l’IA fait gagner du temps sans prendre de décision à ma place.',
      en: 'A second, automated read of a diff before review, drafting a pull request description or documentation: tasks where AI saves time without making decisions for me.',
    },
  },
];

export const aiPrinciples: Item[] = [
  {
    title: { fr: 'Spécifier avant de générer', en: 'Specify before generating' },
    text: {
      fr: 'Un agent ne vaut que par la clarté de la demande. Je pose le besoin, les contraintes et les critères de réussite avant la première ligne de code.',
      en: 'An agent is only as good as the request. I set out the need, the constraints and the success criteria before the first line of code.',
    },
  },
  {
    title: { fr: 'Tout relire, tout tester', en: 'Review everything, test everything' },
    text: {
      fr: 'Le code généré passe par les mêmes garde-fous que le mien : typage, tests, lint et relecture du diff. Je ne fusionne jamais un code que je ne comprends pas.',
      en: 'Generated code goes through the same safeguards as mine: types, tests, linting and a diff review. I never merge code I do not understand.',
    },
  },
  {
    title: { fr: 'Donner le bon contexte', en: 'Provide the right context' },
    text: {
      fr: 'Conventions du projet, commandes utiles, pièges connus : je les documente dans le dépôt pour que l’agent travaille comme un membre de l’équipe.',
      en: 'Project conventions, useful commands, known pitfalls: I document them in the repository so the agent works like a member of the team.',
    },
  },
  {
    title: { fr: 'Protéger les données', en: 'Protect the data' },
    text: {
      fr: 'Pas de secrets ni de données client confiées à un outil sans cadre clair. La confidentialité passe avant le gain de temps.',
      en: 'No secrets or client data handed to a tool without a clear framework. Confidentiality comes before saving time.',
    },
  },
];

export const aiExample: L = {
  fr: 'Ce site a été conçu et fait évoluer avec Claude Code. Je décris une évolution (structure bilingue, contenu, refonte graphique), l’agent la réalise sur une branche dédiée et ouvre une pull request avec des captures d’écran ; je relis, je demande des corrections, puis je fusionne moi-même. Le déploiement se fait ensuite automatiquement sur GitHub Pages.',
  en: 'This website was built and iterated on with Claude Code. I describe a change (bilingual structure, content, redesign), the agent implements it on a dedicated branch and opens a pull request with screenshots; I review it, ask for fixes, then merge it myself. Deployment to GitHub Pages is then automatic.',
};

export const aiTools: Record<Lang, string[]> = {
  fr: ['Claude Code', 'Agents de code', 'Revue de pull requests', 'GitHub', 'GEO (référencement par les IA)'],
  en: ['Claude Code', 'Coding agents', 'Pull request review', 'GitHub', 'GEO (AI search optimisation)'],
};

export const aiHomeSummary: L = {
  fr: 'J’utilise des agents de code comme Claude Code au quotidien : pour déléguer les tâches bien cadrées, explorer une base de code ou prototyper. Avec une règle simple : tout ce qui est généré est relu, testé et compris avant d’être fusionné.',
  en: 'I use coding agents such as Claude Code every day: to delegate well-scoped tasks, explore a codebase or prototype. With one simple rule: everything generated is reviewed, tested and understood before it is merged.',
};
