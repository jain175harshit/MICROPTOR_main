import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string().max(75),
    // Bounded so SEO hygiene is a build error rather than a review comment.
    description: z.string().min(70).max(165),
    publishDate: z.date(),
    updatedDate: z.date().optional(),
    author: z.string().default('MICROPTOR'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { insights };
