import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Articles : src/content/blog/<langue>/<slug>.md
// Utiliser le même nom de fichier dans les deux langues pour lier les traductions.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
