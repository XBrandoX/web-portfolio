import { defineConfig } from 'astro/config';

const site = process.env.PUBLIC_SITE_URL || 'https://xbrandox.github.io';
const rawBase = process.env.PUBLIC_BASE_PATH ?? (process.env.GITHUB_ACTIONS ? '/web-portfolio' : '/');
const base = rawBase === '/' ? '/' : `/${rawBase.replace(/^\/|\/$/g, '')}`;

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  build: {
    inlineStylesheets: 'auto',
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'eu', 'ja', 'zh', 'ko'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  vite: {
    build: {
      chunkSizeWarningLimit: 650,
    },
  },
});
