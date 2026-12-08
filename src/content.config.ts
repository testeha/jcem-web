import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
const historias = defineCollection({ loader: glob({ pattern: '*.json', base: './src/content/historias' }) });
const paginas = defineCollection({ loader: glob({ pattern: '*.json', base: './src/content/paginas' }) });
export const collections = { historias, paginas };
