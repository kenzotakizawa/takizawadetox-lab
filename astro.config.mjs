// @ts-check
import { rename } from 'node:fs/promises';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://takizawadetox-lab.com',
  trailingSlash: 'always',
  integrations: [
    sitemap(),
    {
      name: 'publish-sitemap',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          // Publish the generated index at the URL advertised in robots.txt.
          await rename(new URL('sitemap-index.xml', dir), new URL('sitemap.xml', dir));
        },
      },
    },
  ],
});
