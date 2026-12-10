// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

const wpDomains = new Set(['cms.aldimaul.my.id']);
if (process.env.WP_REST_URL) {
  try {
    wpDomains.add(new URL(process.env.WP_REST_URL).hostname);
  } catch {
    // Abaikan bila URL env tidak valid
  }
}

// https://astro.build/config
export default defineConfig({
  site: 'https://panatagama.sch.id',
  integrations: [
    tailwind({ applyBaseStyles: false }),
    sitemap({
      filter: (page) =>
        !page.endsWith('/404/') &&
        !page.endsWith('/404') &&
        !page.endsWith('/panatamart/') &&
        !page.endsWith('/panatamart'),
    }),
  ],
  image: {
    // Layout-shift-free responsive images & optimasi cover remote dari WordPress
    responsiveStyles: true,
    domains: [...wpDomains],
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
