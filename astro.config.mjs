import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  site: 'https://jsonformat.lat',
  output: 'static',
  integrations: [sitemap()],

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh'],
  },

  adapter: cloudflare()
});