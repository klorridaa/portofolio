// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { CONFIG } from './src/data/config.ts';

// https://astro.build/config
export default defineConfig({
  site: CONFIG.site.url,
  output: 'static',

  integrations: [
    mdx({
      gfm: true,
      shikiConfig: {
        theme: 'github-dark-default',
      },
    }),
    sitemap(),
  ],
});
