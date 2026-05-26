import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

const entrySchema = z.object({
  title: z.string(),
  summary: z.string(),
  thesis: z.string().optional(),
  date: z.date(),
  tags: z.array(z.string()),
  status: z.string(),
  slug: z.string(),
  order: z.number().optional(),
  framework: z.array(z.enum(['Intent', 'Signal', 'Decision', 'Action', 'Evidence'])).optional(),
  label: z.string().optional(),
  event: z.string().optional(),
  eventDates: z.string().optional(),
  location: z.string().optional(),
  sessionDate: z.string().optional(),
  deck: z.string().optional(),
  heroImage: z.string().optional()
});

const artifacts = defineCollection({
  loader: glob({ base: './src/content/artifacts', pattern: '**/*.{md,mdx}' }),
  schema: entrySchema
});

const sessions = defineCollection({
  loader: glob({ base: './src/content/sessions', pattern: '**/*.{md,mdx}' }),
  schema: entrySchema
});

export const collections = { artifacts, sessions };
