import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://formaty.cl',
  output: 'static',
  integrations: [sitemap()]
});
