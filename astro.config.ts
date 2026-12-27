import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://asametulvi.dev',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'tr'],
  },
  devToolbar: {
    enabled: false,
  },
});
