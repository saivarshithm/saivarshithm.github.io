import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from './src/config/site.ts';

/** Keeps robots.txt in sync with site.url from the central config. */
const robots = () => ({
  name: 'robots-from-site-config',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      await writeFile(
        join(fileURLToPath(dir), 'robots.txt'),
        `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site.url).href}\n`,
      );
    },
  },
});

export default defineConfig({
  site: site.url,
  output: 'static',
  integrations: [sitemap(), robots()],
  build: {
    inlineStylesheets: 'auto',
  },
});
