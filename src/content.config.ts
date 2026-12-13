import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Um arquivo por app e idioma: privacidade/<slug>/<idioma>.md
const privacidade = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/privacidade' }),
  schema: z.object({ titulo: z.string(), atualizada: z.string(), resumo: z.string().optional() }),
});

export const collections = { privacidade };
