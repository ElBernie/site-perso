export const languages = { fr: 'Français', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'fr';

export const ui = {
  fr: {
    'site.name': 'Bernard Arroues',
    'site.tagline': 'Développeur fullstack à Douarnenez : portfolio, CV et blog',
    'nav.home': 'Accueil',
    'nav.about': 'À propos',
    'nav.projects': 'Projets',
    'nav.blog': 'Blog',
    'lang.switch': 'English',
    'home.title': 'Bonjour, je suis Bernard.',
    'home.intro': 'Développeur fullstack installé à Douarnenez, je conçois des applications web de l’architecture à la mise en production, avec TypeScript, React et Rust. Je suis aujourd’hui développeur web chez Maison Cadiou et reste disponible pour des missions freelance.',
    'home.latest': 'Derniers articles',
    'home.cta.projects': 'Voir mes projets',
    'home.cta.about': 'Mon parcours',
    'about.title': 'À propos',
    'about.intro': 'Je suis venu au développement en autodidacte, après une première vie professionnelle à l’Assemblée nationale où je m’occupais déjà, entre autres, du site web d’un député. Depuis 2020, je conçois et déploie des applications web complètes : front-end, API, bases de données, mise en production et référencement. J’aime comprendre un besoin avant de choisir une technologie, et je garde une veille active, en ce moment surtout du côté de Rust.',
    'about.experience': 'Expérience',
    'about.education': 'Formation',
    'about.skills': 'Compétences',
    'about.cv': 'Télécharger le CV (PDF)',
    'projects.title': 'Projets',
    'projects.intro': 'Une sélection de projets personnels et professionnels, du produit en cours de construction au site institutionnel.',
    'blog.title': 'Blog',
    'blog.intro': 'Notes techniques, réflexions et retours d’expérience sur le développement web.',
    'contact.title': 'Contact',
    'contact.text': 'Pour un poste, une mission freelance ou simplement échanger, écrivez-moi.',
    'blog.back': '← Tous les articles',
    'blog.empty': 'Aucun article pour le moment.',
    'footer.made': 'Fait avec Astro',
  },
  en: {
    'site.name': 'Bernard Arroues',
    'site.tagline': 'Full-stack developer in Douarnenez, Brittany: portfolio, résumé and blog',
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.blog': 'Blog',
    'lang.switch': 'Français',
    'home.title': "Hi, I'm Bernard.",
    'home.intro': 'I am a full-stack developer based in Douarnenez, Brittany. I build web applications from architecture to production, with TypeScript, React and Rust. I currently work as a web developer at Maison Cadiou and remain available for freelance projects.',
    'home.latest': 'Latest posts',
    'home.cta.projects': 'See my projects',
    'home.cta.about': 'My background',
    'about.title': 'About',
    'about.intro': 'I came to software development self-taught, after a first career at the French National Assembly, where my duties already included running a member of parliament’s website. Since 2020 I have designed and shipped complete web applications: front end, APIs, databases, deployment and SEO. I like to understand a need before choosing a technology, and I keep a close eye on the ecosystem, these days mostly on Rust.',
    'about.experience': 'Experience',
    'about.education': 'Education',
    'about.skills': 'Skills',
    'about.cv': 'Download résumé (PDF)',
    'projects.title': 'Projects',
    'projects.intro': 'A selection of personal and professional projects, from a product under construction to an institutional website.',
    'blog.title': 'Blog',
    'blog.intro': 'Technical notes, thoughts and lessons learned about web development.',
    'contact.title': 'Contact',
    'contact.text': 'For a job, a freelance project or just a chat, feel free to get in touch.',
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
