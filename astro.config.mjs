import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://formaty.cl',
  output: 'static',
  integrations: [
    sitemap({
      // Las taxonomías se mantienen como navegación interna, pero no se indexan
      // mientras cada archivo tenga muy pocos artículos y contenido repetitivo.
      filter: (page) =>
        !/https:\/\/formaty\.cl\/(?:blog\/(categoria|etiqueta|subcategoria|tema)\/|404\.html$)/.test(page),
    }),
  ],
});
