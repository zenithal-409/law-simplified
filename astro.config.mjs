import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://zenithal-409.github.io',
  base: '/law-simplified/',
  output: 'static',
  integrations: [mdx(), sitemap()],
  prefetch: { prefetchAll: true },
  compressHTML: true,
});
