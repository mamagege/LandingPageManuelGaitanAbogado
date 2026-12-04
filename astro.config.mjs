// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Netlify define URL con el dominio principal del sitio en cada build
// (el dominio propio cuando ya esté conectado). Se puede forzar con SITE_URL.
const site = process.env.SITE_URL || process.env.URL || 'http://localhost:4321';

export default defineConfig({
  site,
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({
      filter: (page) => !/\/(gracias|404)$/.test(page.replace(/\/$/, '')),
    }),
  ],
});
