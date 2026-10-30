// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://kairos-559.pages.dev',
  integrations: [
    tailwind(),
    // Demo layouts and the Blog stay out of search until they are launch-ready.
    sitemap({
      filter: (page) => !/\/(explore|blog)(\/|$)/.test(new URL(page).pathname),
    }),
  ],
  markdown: {
    // Dual light/dark Shiki themes — the `.dark` class strategy switches
    // between them via CSS variables (see src/styles/global.css).
    // Astro already auto-adds `id`s to headings, so no rehype-slug needed.
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: true,
    },
  },
  i18n: {
    defaultLocale: "en",
    locales: ["en", "zh-tw"],
    routing: {
      prefixDefaultLocale: true
    }
  }
});