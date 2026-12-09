import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Projects: one .md file per project in src/content/projects/
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    // One or two sentences. Markdown links like [text](https://…) become links on the card.
    description: z.string(),
    // Path to an image in public/, e.g. "/images/projects/my-project.jpg"
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    // "cover" fills the card (screenshots); "contain" fits it with padding (logos).
    imageFit: z.enum(['cover', 'contain']).default('cover'),
    // External link (repo, live site). If the file has body text, it also gets its own page.
    url: z.string().optional(),
    // Name of a three.js demo in src/demos/ (without .ts). Gives the project its own page.
    demo: z.string().optional(),
    // When it was completed. Projects are listed newest first; undated ones go last.
    date: z.coerce.date().optional(),
    // Tie-break for projects with the same date (or none): lower numbers show first.
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
