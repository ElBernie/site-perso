/** Langues complètes du site : toutes les pages existent en FR et en EN. */
export const languages = { fr: 'Français', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'fr';

/** Toutes les langues, breton compris. Le breton ne couvre que l'accueil (/br/). */
export const siteLanguages = { ...languages, br: 'Brezhoneg' } as const;
export type SiteLang = keyof typeof siteLanguages;

/** Libellé du sélecteur de langue, écrit dans la langue cible. */
export const readIn: Record<SiteLang, string> = {
  fr: 'Lire en français',
  en: 'Read in English',
  br: 'Lenn e brezhoneg',
};

/** Locales Open Graph. */
export const ogLocale: Record<SiteLang, string> = { fr: 'fr_FR', en: 'en_GB', br: 'br_FR' };

/** Chemins qui existent en breton. */
export const brPaths = ['/'];

export const ui = {
  fr: {
    'site.name': 'Bernard Arroues',
    'site.role': 'Développeur fullstack',
    'site.tagline': 'Développeur fullstack à Douarnenez : portfolio, CV et blog',
    'meta.home': 'Bernard Arroues, développeur fullstack à Douarnenez : applications web en TypeScript, React, Node.js et Rust. Portfolio, parcours et blog.',
    'meta.about': 'Parcours de Bernard Arroues, développeur web autodidacte : expérience, formation et compétences (TypeScript, React, Rust).',
    'meta.projects': 'Projets de Bernard Arroues : produits personnels et sites professionnels, dont une API de génération de PDF en Rust.',
    'meta.ai': 'Comment Bernard Arroues utilise les agents de code IA comme Claude Code au quotidien, et ses règles pour garder un code de qualité.',
    'meta.probono': 'Missions pro bono de Bernard Arroues pour des associations et projets d’intérêt général : sites web, outils et conseil technique.',
    'meta.blog': 'Blog de Bernard Arroues : notes techniques et retours d’expérience sur le développement web, Rust et l’IA.',
    'meta.og.alt': 'Bernard Arroues, développeur fullstack',
    'nav.home': 'Accueil',
    'nav.about': 'Parcours',
    'nav.projects': 'Projets',
    'nav.ai': 'IA',
    'nav.blog': 'Blog',
    'nav.probono': 'Pro bono',
    'a11y.skip': 'Aller au contenu',
    'a11y.nav': 'Navigation principale',
    'a11y.theme': 'Basculer le thème clair / sombre',
    'a11y.menu': 'Ouvrir le menu',
    'home.badge': 'Développeur web chez Maison Cadiou · ouvert aux projets pro bono',
    'home.eyebrow': 'Développeur fullstack · Douarnenez',
    'home.title': 'Je conçois des applications web, de l’architecture à la mise en production.',
    'home.intro': 'TypeScript et React côté interface, Node.js et Rust côté serveur, et des agents de code IA au quotidien pour aller plus vite sans rien céder sur la qualité.',
    'home.cta.contact': 'Me contacter',
    'home.cta.about': 'Voir mon parcours',
    'home.services': 'Ce que je fais',
    'home.featured': 'Projets à la une',
    'home.all.projects': 'Tous les projets',
    'home.latest': 'Derniers articles',
    'home.all.posts': 'Tous les articles',
    'home.ai.eyebrow': 'Pratique',
    'home.ai.title': 'L’IA dans mon quotidien de développeur',
    'home.ai.more': 'Lire ma façon de travailler avec l’IA',
    'about.eyebrow': 'Parcours',
    'about.title': 'Un parcours de développeur autodidacte',
    'about.intro': 'Je suis venu au développement en autodidacte, avant de valider le titre professionnel Développeur web et web mobile. Depuis 2020, je conçois et déploie des applications web complètes : front-end, API, bases de données, mise en production et référencement. J’aime comprendre un besoin avant de choisir une technologie, et je garde une veille active, en ce moment surtout du côté de Rust et des outils d’IA pour développeurs.',
    'about.experience': 'Expérience',
    'about.education': 'Formation',
    'about.skills': 'Compétences',
    'about.cv': 'Télécharger le CV (PDF)',
    'projects.eyebrow': 'Portfolio',
    'projects.title': 'Projets',
    'projects.intro': 'Une sélection de projets personnels et professionnels, du produit en cours de construction au site institutionnel.',
    'ai.eyebrow': 'Intelligence artificielle',
    'ai.title': 'Ma pratique de l’IA',
    'ai.intro': 'J’utilise chaque jour des agents de code comme Claude Code, au travail comme sur mes projets personnels. Voici comment je m’en sers, et les règles que je me fixe pour que l’IA reste un accélérateur et non une source de dette technique.',
    'ai.uses': 'Comment je m’en sers',
    'ai.principles': 'Mes règles de travail',
    'ai.example': 'Un exemple concret : ce site',
    'ai.tools': 'Outils',
    'ai.cta': 'Vous voulez intégrer ces pratiques dans votre équipe, ou en parler ?',
    'probono.eyebrow': 'Pro bono',
    'probono.title': 'Missions pro bono',
    'probono.intro': 'Je ne prends pas de missions freelance pour le moment. En revanche, je consacre une partie de mon temps libre à des projets pro bono : des associations et des initiatives d’intérêt général qui ont besoin d’un coup de main technique sans en avoir le budget.',
    'probono.who': 'Pour qui',
    'probono.what': 'Ce que je peux faire',
    'probono.how': 'Comment ça se passe',
    'probono.limits': 'Bon à savoir',
    'probono.cta.title': 'Vous portez un projet ?',
    'probono.cta.text': 'Présentez-moi votre structure, votre besoin et vos échéances en quelques lignes : je vous réponds pour en discuter.',
    'probono.cta.button': 'Proposer un projet',
    'probono.mail.subject': 'Projet pro bono',
    'probono.home': 'En savoir plus sur les missions pro bono',
    'blog.eyebrow': 'Blog',
    'blog.title': 'Notes et retours d’expérience',
    'blog.intro': 'Notes techniques, réflexions et retours d’expérience sur le développement web, Rust et l’IA.',
    'blog.back': 'Tous les articles',
    'blog.empty': 'Aucun article pour le moment.',
    'blog.read': 'Lire l’article',
    'blog.minutes': 'min de lecture',
    'contact.eyebrow': 'Contact',
    'contact.title': 'Travaillons ensemble',
    'contact.text': 'Pour un poste, un projet pro bono ou simplement échanger, écrivez-moi.',
    'footer.tagline': 'Développeur fullstack à Douarnenez, en Bretagne.',
  },
  en: {
    'site.name': 'Bernard Arroues',
    'site.role': 'Full-stack developer',
    'site.tagline': 'Full-stack developer in Douarnenez, Brittany: portfolio, résumé and blog',
    'meta.home': 'Bernard Arroues, full-stack developer in Brittany, France: web applications with TypeScript, React, Node.js and Rust. Portfolio, background and blog.',
    'meta.about': 'Background of Bernard Arroues, self-taught web developer: experience, education and skills (TypeScript, React, Rust).',
    'meta.projects': 'Projects by Bernard Arroues: personal products and professional websites, including a PDF generation API written in Rust.',
    'meta.ai': 'How Bernard Arroues uses AI coding agents such as Claude Code every day, with clear rules to keep code quality high.',
    'meta.probono': 'Pro bono work by Bernard Arroues for non-profits and public-interest projects: websites, tools and technical advice.',
    'meta.blog': 'Blog by Bernard Arroues: technical notes and lessons learned about web development, Rust and AI.',
    'meta.og.alt': 'Bernard Arroues, full-stack developer',
    'nav.home': 'Home',
    'nav.about': 'Background',
    'nav.projects': 'Projects',
    'nav.ai': 'AI',
    'nav.blog': 'Blog',
    'nav.probono': 'Pro bono',
    'a11y.skip': 'Skip to content',
    'a11y.nav': 'Main navigation',
    'a11y.theme': 'Toggle light / dark theme',
    'a11y.menu': 'Open menu',
    'home.badge': 'Web developer at Maison Cadiou · open to pro bono projects',
    'home.eyebrow': 'Full-stack developer · Brittany, France',
    'home.title': 'I build web applications, from architecture to production.',
    'home.intro': 'TypeScript and React on the front end, Node.js and Rust on the server, and AI coding agents every day to move faster without compromising on quality.',
    'home.cta.contact': 'Get in touch',
    'home.cta.about': 'See my background',
    'home.services': 'What I do',
    'home.featured': 'Featured projects',
    'home.all.projects': 'All projects',
    'home.latest': 'Latest posts',
    'home.all.posts': 'All posts',
    'home.ai.eyebrow': 'Practice',
    'home.ai.title': 'AI in my day-to-day work',
    'home.ai.more': 'How I work with AI',
    'about.eyebrow': 'Background',
    'about.title': 'A self-taught developer’s path',
    'about.intro': 'I came to software development self-taught, then earned the French state certification “Web and mobile web developer”. Since 2020 I have designed and shipped complete web applications: front end, APIs, databases, deployment and SEO. I like to understand a need before choosing a technology, and I keep a close eye on the ecosystem, these days mostly on Rust and AI tools for developers.',
    'about.experience': 'Experience',
    'about.education': 'Education',
    'about.skills': 'Skills',
    'about.cv': 'Download résumé (PDF)',
    'projects.eyebrow': 'Portfolio',
    'projects.title': 'Projects',
    'projects.intro': 'A selection of personal and professional projects, from a product under construction to an institutional website.',
    'ai.eyebrow': 'Artificial intelligence',
    'ai.title': 'How I work with AI',
    'ai.intro': 'I use coding agents such as Claude Code every day, at work and on my own projects. Here is how I use them, and the rules I follow so that AI stays an accelerator rather than a source of technical debt.',
    'ai.uses': 'How I use it',
    'ai.principles': 'My working rules',
    'ai.example': 'A concrete example: this website',
    'ai.tools': 'Tools',
    'ai.cta': 'Want to bring these practices to your team, or just talk about them?',
    'probono.eyebrow': 'Pro bono',
    'probono.title': 'Pro bono work',
    'probono.intro': 'I am not taking on freelance work at the moment. However, I dedicate part of my spare time to pro bono projects: non-profits and public-interest initiatives that need technical help but lack the budget for it.',
    'probono.who': 'Who it is for',
    'probono.what': 'What I can do',
    'probono.how': 'How it works',
    'probono.limits': 'Good to know',
    'probono.cta.title': 'Have a project in mind?',
    'probono.cta.text': 'Tell me about your organisation, your needs and your timeline in a few lines, and I will get back to you to discuss it.',
    'probono.cta.button': 'Propose a project',
    'probono.mail.subject': 'Pro bono project',
    'probono.home': 'Learn more about pro bono work',
    'blog.eyebrow': 'Blog',
    'blog.title': 'Notes and lessons learned',
    'blog.intro': 'Technical notes, thoughts and lessons learned about web development, Rust and AI.',
    'blog.back': 'All posts',
    'blog.empty': 'No posts yet.',
    'blog.read': 'Read the post',
    'blog.minutes': 'min read',
    'contact.eyebrow': 'Contact',
    'contact.title': 'Let’s work together',
    'contact.text': 'For a job, a pro bono project or just a chat, feel free to get in touch.',
    'footer.tagline': 'Full-stack developer in Douarnenez, Brittany.',
  },
} as const;

export type UiKey = keyof (typeof ui)['fr'];

/**
 * Breton : seulement l'accueil, la navigation et le pied de page.
 * Les clés absentes retombent sur le français.
 * Texte généré, à faire relire par un brittophone.
 */
const br: Partial<Record<UiKey | BrKey, string>> = {
  'site.role': 'Diorroer fullstack',
  'site.tagline': 'Diorroer fullstack e Douarnenez : portfolio, CV ha blog',
  'meta.home': 'Bernard Arroues, diorroer fullstack e Douarnenez : arloadoù web gant TypeScript, React, Node.js ha Rust.',
  'meta.og.alt': 'Bernard Arroues, diorroer fullstack',
  'nav.home': 'Degemer',
  'nav.about': 'Hentad',
  'nav.projects': 'Raktresoù',
  'nav.ai': 'IA',
  'nav.blog': 'Blog',
  'nav.probono': 'Pro bono',
  'a11y.skip': 'Mont d’an endalc’had',
  'a11y.nav': 'Merdeiñ pennañ',
  'a11y.theme': 'Cheñch etre al liv sklaer hag al liv teñval',
  'a11y.menu': 'Digeriñ al lañser',
  'home.badge': 'Diorroer web e Maison Cadiou · digor d’ar raktresoù pro bono',
  'home.eyebrow': 'Diorroer fullstack · Douarnenez',
  'home.title': 'Sevel a ran arloadoù web, adalek an tresañ betek al lakaat enlinenn.',
  'home.intro': 'TypeScript ha React evit an etrefas, Node.js ha Rust evit ar servijer, hag ajantoù kod IA bemdez evit mont buanoc’h hep koll war ar c’halite.',
  'home.cta.contact': 'Skrivit din',
  'br.notice.title': 'Lec’hienn divyezhek, degemer e brezhoneg',
  'br.notice.text': 'Ar bajenn-mañ hepken a zo e brezhoneg. Ar peurrest eus al lec’hienn a zo e galleg hag e saozneg : dibabit ar yezh a blij deoc’h.',
  'br.notice.more': 'Gouzout hiroc’h',
  'contact.eyebrow': 'Darempred',
  'contact.title': 'Labourat asambles',
  'contact.text': 'Evit ul labour, ur raktres pro bono pe evit kaozeal hepken, skrivit din.',
  'footer.tagline': 'Diorroer fullstack e Douarnenez, e Breizh.',
};
type BrKey = 'br.notice.title' | 'br.notice.text' | 'br.notice.more';

export function t(lang: SiteLang, key: UiKey): string {
  if (lang === 'br') return br[key] ?? ui[defaultLang][key];
  return ui[lang][key] ?? ui[defaultLang][key];
}

/** Clés propres à l'accueil breton. */
export const tBr = (key: BrKey): string => br[key]!;

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Construit une URL interne : localizedPath('en', '/blog') -> /en/blog/ */
export function localizedPath(lang: SiteLang, path = '/'): string {
  const clean = ('/' + path).replace(/\/+/g, '/').replace(/\/$/, '');
  const prefix = lang === defaultLang ? '' : `/${lang}`;
  return `${base}${prefix}${clean}/`.replace(/\/+/g, '/');
}

/** Retire la base et le préfixe de langue d'un chemin courant. */
export function stripLang(pathname: string): string {
  let p = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  for (const l of Object.keys(siteLanguages)) {
    if (p === `/${l}` || p.startsWith(`/${l}/`)) p = p.slice(l.length + 1);
  }
  return p || '/';
}

export function formatDate(date: Date, lang: Lang): string {
  return date.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
}
