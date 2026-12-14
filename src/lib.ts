import { getCollection } from 'astro:content';
import type { Lang } from './i18n/ui';

/** Articles publiés d'une langue, du plus récent au plus ancien. */
export async function getPosts(lang: Lang) {
  const posts = await getCollection('blog', ({ id, data }) => id.startsWith(`${lang}/`) && !data.draft);
  return posts
    .map((p) => ({ ...p, slug: p.id.slice(lang.length + 1) }))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
