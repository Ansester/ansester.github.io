import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    credit: z.string(),
    lead: z.string(),
    visual: z.enum(['human', 'fieldlens', 'roomwise']).optional(),
    coDeveloper: z.object({ name: z.string(), url: z.url(), year: z.string() }).optional(),
    homeTitle: z.string().optional(),
    homeRole: z.string().optional(),
    homeSummary: z.string().optional(),
    note: z.string().regex(/^\/research\/.+\.pdf(?:\?v=[a-f0-9]+)?$/).optional(),
  }),
});
export const collections = { work };
