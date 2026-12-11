export default defineNuxtConfig({
  compatibilityDate: '2026-12-04',
  devtools: { enabled: false },
  css: [
    '@fontsource/inter/latin-400.css',
    '@fontsource/inter/latin-500.css',
    '@fontsource/inter/latin-600.css',
    '@fontsource/inter/latin-700.css',
    '@fontsource/caveat/latin-500.css',
    '@fontsource/caveat/latin-600.css',
    '@fontsource/caveat/latin-700.css',
    '@fontsource/jetbrains-mono/latin-500.css',
    '@fontsource/jetbrains-mono/latin-600.css',
    '~/assets/css/main.css',
  ],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      title: 'Naufal Nabil // Backend & Mobile Dev',
        meta: [
          { charset: 'utf-8' },
          { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
          { name: 'description', content: 'Portfolio Naufal Nabil — Backend & Mobile Developer.' },
        ],
        link: [{ rel: 'icon', type: 'image/png', href: '/favicon.png' }],
      },
  },
  routeRules: {
    '/': { redirect: '/home' },
  },
});
