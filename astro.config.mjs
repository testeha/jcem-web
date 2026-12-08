import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://juntoscambiamoselmundo.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
