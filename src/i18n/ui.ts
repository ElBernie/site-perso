export const languages = { fr: 'Français', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'fr';

export const ui = {
  fr: {
    'site.name': 'Bernard',
    'site.tagline': 'Portfolio, CV et blog',
    'nav.home': 'Accueil',
    'nav.about': 'À propos',
    'nav.projects': 'Projets',
    'nav.blog': 'Blog',
    'lang.switch': 'English',
    'home.title': 'Bonjour, je suis Bernard.',
    'home.intro': "Texte d'accroche provisoire : une ou deux phrases sur qui vous êtes et ce que vous faites.",
    'home.latest': 'Derniers articles',
    'home.cta.projects': 'Voir mes projets',
    'home.cta.about': 'Mon parcours',
    'about.title': 'À propos',
    'about.intro': 'Présentation provisoire. Ici viendra votre parcours, vos centres d’intérêt et ce qui vous motive.',
    'about.experience': 'Expérience',
    'about.education': 'Formation',
    'about.skills': 'Compétences',
    'about.cv': 'Télécharger le CV (PDF)',
    'projects.title': 'Projets',
    'projects.intro': 'Une sélection de projets. Les exemples ci-dessous sont provisoires.',
    'blog.title': 'Blog',
    'blog.intro': 'Notes, réflexions et retours d’expérience.',
    'blog.back': '← Tous les articles',
    'blog.empty': 'Aucun article pour le moment.',
    'footer.made': 'Fait avec Astro',
  },
  en: {
    'site.name': 'Bernard',
    'site.tagline': 'Portfolio, résumé and blog',
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.blog': 'Blog',
    'lang.switch': 'Français',
    'home.title': "Hi, I'm Bernard.",
    'home.intro': 'Placeholder intro: one or two sentences about who you are and what you do.',
    'home.latest': 'Latest posts',
    'home.cta.projects': 'See my projects',
    'home.cta.about': 'My background',
    'about.title': 'About',
    'about.intro': 'Placeholder bio. Your background, interests and what drives you will go here.',
    'about.experience': 'Experience',
    'about.education': 'Education',
    'about.skills': 'Skills',
    'about.cv': 'Download résumé (PDF)',
    'projects.title': 'Projects',
    'projects.intro': 'A selection of projects. The examples below are placeholders.',
    'blog.title': 'Blog',
    'blog.intro': 'Notes, thoughts and lessons learned.',
    'blog.back': '← All posts',
    'blog.empty': 'No posts yet.',
    'footer.made': 'Built with Astro',
  },
} as const;

export type UiKey = keyof (typeof ui)['fr'];

export function t(lang: Lang, key: UiKey): string {
  return ui[lang][key] ?? ui[defaultLang][key];
}

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Construit une URL interne : localizedPath('en', '/blog') -> /site-perso/en/blog/ */
export function localizedPath(lang: Lang, path = '/'): string {
  const clean = ('/' + path).replace(/\/+/g, '/').replace(/\/$/, '');
  const prefix = lang === defaultLang ? '' : `/${lang}`;
  return `${base}${prefix}${clean}/`.replace(/\/+/g, '/');
}

/** Retire la base et le préfixe de langue d'un chemin courant. */
export function stripLang(pathname: string): string {
  let p = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  for (const l of Object.keys(languages)) {
    if (p === `/${l}` || p.startsWith(`/${l}/`)) p = p.slice(l.length + 1);
  }
  return p || '/';
}

export function formatDate(date: Date, lang: Lang): string {
  return date.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
}
