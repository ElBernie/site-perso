import rss from '@astrojs/rss';
import { getPosts } from './lib';
import { localizedPath, t, type Lang } from './i18n/ui';

export async function rssResponse(lang: Lang, site: URL) {
  const posts = await getPosts(lang);
  return rss({
    title: `${t(lang, 'site.name')} · ${t(lang, 'nav.blog')}`,
    description: t(lang, 'blog.intro'),
    site: new URL(localizedPath(lang, '/'), site).toString(),
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: localizedPath(lang, `/blog/${p.slug}`),
    })),
    customData: `<language>${lang === 'fr' ? 'fr-FR' : 'en-GB'}</language>`,
  });
}
