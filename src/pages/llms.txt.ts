import { getPosts } from '../lib';
import { localizedPath, t, type Lang } from '../i18n/ui';
import { contact } from '../data/contact';
import { pack, packActive } from '../config';

// llms.txt (https://llmstxt.org) : résumé du site destiné aux moteurs et assistants IA.
export async function GET({ site }: { site: URL }) {
  const url = (lang: Lang, path: string) => new URL(localizedPath(lang, path), site).toString();
  const pages = ['/about', '/projects', '/ai', '/pro-bono', '/blog', ...(packActive ? ['/companies' as const] : []), ...(pack.recrutement ? ['/cv' as const] : [])];
  const labels = { '/about': 'nav.about', '/projects': 'nav.projects', '/ai': 'nav.ai', '/pro-bono': 'nav.probono', '/blog': 'nav.blog', '/companies': 'nav.companies', '/cv': 'cv.title' } as const;
  const metaKey = { '/about': 'meta.about', '/projects': 'meta.projects', '/ai': 'meta.ai', '/pro-bono': 'meta.probono', '/blog': 'meta.blog', '/companies': 'meta.companies', '/cv': 'meta.cv' } as const;

  const section = async (lang: Lang, title: string) => {
    const posts = await getPosts(lang);
    return [
      `## ${title}`,
      '',
      `- [${t(lang, 'nav.home')}](${url(lang, '/')}): ${t(lang, 'meta.home')}`,
      ...pages.map((p) => `- [${t(lang, labels[p])}](${url(lang, p)}): ${t(lang, metaKey[p])}`),
      ...posts.map((p) => `- [${p.data.title}](${url(lang, `/blog/${p.slug}`)}): ${p.data.description}`),
      '',
    ].join('\n');
  };

  const body = [
    `# ${t('en', 'site.name')}`,
    '',
    `> ${t('en', 'meta.home')}`,
    '',
    (packActive
      ? 'Bernard Arroues is a full-stack web developer based in Douarnenez, Brittany (France). Bernard works'
      : 'Bernard Arroues is a full-stack web developer based in Douarnenez, Brittany (France), working as a web developer at Maison Cadiou (klosup.fr) since September 2026. Bernard works') + ' with TypeScript, React, Node.js and Rust, and uses AI coding agents daily. ' + [
      pack.recrutement ? `Bernard is open to a new role from ${pack.disponibilite.en}.` : '',
      pack.prestations ? 'Bernard takes on freelance work on quote, as well as pro bono projects for non-profits and public-interest initiatives.' : 'Bernard is not available for freelance work at the moment, but takes on pro bono projects for non-profits and public-interest initiatives.',
    ].filter(Boolean).join(' '),
    '',
    `The site is bilingual: French (default) and English (under /en/). Contact: ${contact.map((c) => `${c.label} ${c.href.replace('mailto:', '')}`).join(', ')}.`,
    '',
    await section('en', 'English'),
    await section('fr', 'Français'),
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
