// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Published as a GitHub Pages *project* site: https://sakeeo.github.io/Portofolio/
// If the repo is renamed to `sakeeo.github.io` (or a custom domain is added), set base to '/'.
export default defineConfig({
  site: 'https://sakeeo.github.io',
  base: '/Portofolio',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
});
