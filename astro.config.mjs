import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Automatically adapts to both:
// 1. Project site: https://simpleastronaut.github.io/simpleastronuaut.github.io/
// 2. User site (after renaming repo to simpleastronaut.github.io): https://simpleastronaut.github.io/
const site = process.env.SITE_URL || 'https://simpleastronaut.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: true,
    },
  },
});
