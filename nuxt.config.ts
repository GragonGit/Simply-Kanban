// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-07-15',
  devtools: { enabled: true },
  ssr: false,

  app: {
    head: {
      title: 'Simply Kanban',
      meta: [
        { name: 'description', content: 'A Kanban-Board for individual GitHub-Repositories.' }
      ],
      // No font links: the fonts are self-hosted (assets/scss/_fonts.scss), so nothing goes to Google Fonts.
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: 'favicon.svg' }
      ]
    }
  },

  css: ['~/assets/scss/main.scss'],

  // Until 1.1.0 the i18n module sent German browsers to /de/. Keep those bookmarks working.
  routeRules: {
    '/de': { redirect: '/' },
    '/de/**': { redirect: '/' }
  },

  typescript: {
    strict: true
  },

  modules: [
    '@nuxt/eslint',
    '@nuxtjs/i18n'
  ],
  i18n: {
    // No cookies: the module's browser-language detection would store the locale in the
    // `i18n_redirected` cookie. plugins/locale.client.ts picks the locale from the browser instead.
    strategy: 'no_prefix',
    detectBrowserLanguage: false,
    locales: [
      { code: 'en', name: 'English', language: 'en-US', file: 'en.json' },
      { code: 'de', name: 'German', language: 'de-DE', file: 'de.json' }
    ],
    defaultLocale: 'en',
  }
})