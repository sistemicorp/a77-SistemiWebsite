// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.sistemi.ca',

  // Redirects for old URLs live in public/_redirects.
  integrations: [sitemap()],
});
