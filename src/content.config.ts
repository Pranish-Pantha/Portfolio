import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    // Drafts show up in `npm run dev` but are left out of the production build.
    draft: z.boolean().default(false),
    // For posts published elsewhere: the list links out instead of to a local page.
    externalUrl: z.url().optional(),
    publisher: z.string().optional(),
  }),
});

export const collections = { blog };
