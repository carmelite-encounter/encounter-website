import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://encounter.uk.net',
  base: process.env.BASE_PATH || '/',
});
