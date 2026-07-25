import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://marcosrgago.github.io',
  integrations: [sitemap()],
});
