import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
const historias = defineCollection({ loader: glob({ pattern: '*.json', base: './src/content/historias' }) });
export const collections = { historias };
