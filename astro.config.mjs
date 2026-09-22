// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.microptor.com',

  // MUST stay 'directory'. With 'file', Astro emits dist/careers.html, which the
  // host serves at /careers.html - the exact path the 301s redirect away from.
  // A real file shadows a redirect, so the 301 would silently never fire.
  build: { format: 'directory' },
  trailingSlash: 'never',

  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/thanks') && !page.includes('/capability-brief/download'),
    }),
  ],

  vite: { plugins: [tailwindcss()] },

  image: { responsiveStyles: true },
});
