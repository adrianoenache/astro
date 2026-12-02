// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: "https://adrianoenache.github.io",
  base: "/astro/",
  integrations: [sitemap(), mdx()],
  build: {
    assets: '_resources',
    inlineStylesheets: `never`
  },
  prefetch: {
    prefetchAll: true,
  }
});