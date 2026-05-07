import { defineCollection, z } from 'astro:content';

const promptCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    category: z.string().min(1),
    coverImage: z.string().min(1),
    pinterestImage: z.string().optional(),
    ogImage: z.string().optional(),
    prompt: z.string().min(1),
    negativePrompt: z.string().min(1),
    model: z.string().min(1),
    parameters: z.object({
      aspectRatio: z.string().optional(),
      stylize: z.number().optional(),
      chaos: z.number().optional(),
      quality: z.number().optional(),
      seed: z.number().optional(),
    }).optional(),
    tags: z.array(z.string()).min(1),
    date: z.string().min(1),
    featured: z.boolean().default(false),
  }),
});

export const collections = {
  prompts: promptCollection,
};
