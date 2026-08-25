// https://astro.build/config
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';
import node from '@astrojs/node';
import { defineConfig } from 'astro/config';
import rehypeExternalLinks from 'rehype-external-links';
import { serializeSitemap, shouldIndexPage } from './sitemap.mjs';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  site: 'https://roadmap.sh/',
  redirects: {
    '/devops/devops-engineer': {
      status: 301,
      destination: '/devops',
    },
    '/ai-tutor': {
      status: 301,
      destination: '/ai',
    },
  },
  vite: {
    server: {
      allowedHosts: ['roadmap.sh', 'port3k.kamranahmed.info'],
    },
    build: {
      // Pages were shipping two near-identical ~160KB Tailwind bundles
      // (billing.css + _topicId_.css) as render-blocking CSS. A single
      // shared stylesheet halves render-blocking CSS on every page.
      cssCodeSplit: false,
    },
  },
  markdown: {
    shikiConfig: {
      theme: 'dracula',
    },
    rehypePlugins: [
      [
        rehypeExternalLinks,
        {
          target: '_blank',
          rel: function (element) {
            const href = element.properties.href;
            const whiteListedStarts = [
              '/',
              '#',
              'mailto:',
              'https://github.com/kamranahmedse',
              'https://thenewstack.io',
              'https://kamranahmed.info',
              'https://roadmap.sh',
            ];
            if (whiteListedStarts.some((start) => href.startsWith(start))) {
              return [];
            }
            return 'noopener noreferrer nofollow';
          },
        },
      ],
    ],
  },
  build: {
    // The only CSS is the shared Tailwind bundle (~29KB gzipped after
    // dedupe + compression); inlining it removes two render-blocking
    // requests from the critical chain on every page.
    inlineStylesheets: 'always',
  },
  output: 'hybrid',
  adapter: node({
    // middleware mode so server.mjs can add gzip compression;
    // the standalone server ships every text asset uncompressed.
    mode: 'middleware',
  }),
  trailingSlash: 'never',
  integrations: [
    tailwind({
      config: {
        applyBaseStyles: false,
      },
    }),
    sitemap({
      filter: shouldIndexPage,
      serialize: serializeSitemap,
    }),
    react(),
  ],
});
