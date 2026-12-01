import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categoryIds } from './data/site';

/**
 * Projects: one Markdown/MDX file per project in src/content/projects/.
 * The file name (minus extension) becomes the URL: /projects/<file-name>/.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** One or two sentences shown in project lists and cards. */
      summary: z.string(),
      /** Which home page section(s) list this project. */
      categories: z.array(z.enum(categoryIds)).min(1),
      /** Year the project was done (or started). Lists sort newest first. */
      year: z.number().int(),
      /** Set to show in "Featured" at the top of the home page; lower = earlier. */
      featured: z.number().int().positive().optional(),
      tags: z.array(z.string()).default([]),
      links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
      /** Optional image for the featured card and the top of the project page. */
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** Drafts are excluded from the build. */
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
