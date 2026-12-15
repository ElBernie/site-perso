import { contact } from './data/contact';
import { packActive } from './config';
import { localizedPath, t, type Lang } from './i18n/ui';

/** URL absolue d'un chemin interne (base comprise). */
export const abs = (path: string, site: URL | undefined) => new URL(path, site).toString();

/** Identifiants stables des nœuds JSON-LD, pour les relier entre eux. */
export const ids = (site: URL | undefined) => ({
  person: abs(`${localizedPath('fr', '/')}#person`, site),
  website: abs(`${localizedPath('fr', '/')}#website`, site),
});

/** Graphe commun à toutes les pages : le site et son auteur. */
export function baseGraph(lang: Lang, site: URL | undefined) {
  const id = ids(site);
  const sameAs = contact.filter((c) => c.href.startsWith('https://')).map((c) => c.href);
  return [
    {
      '@type': 'WebSite',
      '@id': id.website,
      url: abs(localizedPath('fr', '/'), site),
      name: t(lang, 'site.name'),
      description: t(lang, 'site.tagline'),
      inLanguage: ['fr', 'en'],
      author: { '@id': id.person },
    },
    {
      '@type': 'Person',
      '@id': id.person,
      name: t(lang, 'site.name'),
      jobTitle: t(lang, 'site.role'),
      url: abs(localizedPath('fr', '/'), site),
      image: abs(localizedPath('fr', '/bernard.jpg').replace(/\/$/, ''), site),
      // Masqué quand le pack entreprises est actif.
      ...(packActive ? {} : { worksFor: { '@type': 'Organization', name: 'Maison Cadiou', url: 'https://klosup.fr' } }),
      homeLocation: {
        '@type': 'Place',
        address: { '@type': 'PostalAddress', addressLocality: 'Douarnenez', addressRegion: 'Bretagne', addressCountry: 'FR' },
      },
      knowsAbout: ['TypeScript', 'React', 'Next.js', 'Node.js', 'Rust', 'PostgreSQL', 'SEO', 'GEO', 'AI coding agents'],
      knowsLanguage: ['fr', 'en'],
      sameAs,
    },
  ];
}
