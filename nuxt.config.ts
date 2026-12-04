export default defineNuxtConfig({
  compatibilityDate: '2026-12-04',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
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
    },
  },
  routeRules: {
    '/': { redirect: '/home' },
  },
});
