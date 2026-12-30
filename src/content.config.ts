import { globSync } from 'node:fs';
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

// Astro's glob loader skips cache eviction when the last matching file is removed.
const postBase = './src/content/posts';
const pattern = '**/*.{md,mdx}';
const hasPosts = globSync(postBase + '/' + pattern).length > 0;

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema(),
  }),
  posts: defineCollection({
    loader: hasPosts ? glob({ pattern, base: postBase }) : async () => [],
    schema: z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    }),
  }),
};
