// Starts the app in the first browser language we have (`de-AT` counts as `de`), else in the default.
// This replaces the i18n module's browser-language detection, which would store the locale in a
// cookie (see nuxt.config.ts). The app has no language switcher, so there is nothing to save. If one
// is added, save the choice in localStorage under a prefixed key such as `simply-kanban:locale`.
export default defineNuxtPlugin({
  name: 'simply-kanban:locale',
  // The i18n module sets the default locale first; this then switches to the browser's.
  dependsOn: ['i18n:plugin:route-locale-detect'],
  async setup() {
    const i18n = useNuxtApp().$i18n
    await i18n.setLocale(pickLocale(navigator.languages, i18n.localeCodes.value, i18n.defaultLocale))
  }
})

function pickLocale<T extends string>(browserLanguages: readonly string[], available: readonly T[], fallback: T): T {
  const isAvailable = (code: string): code is T => available.includes(code as T)

  for (const language of browserLanguages) {
    if (isAvailable(language)) return language
    const base = language.split('-')[0] ?? language
    if (isAvailable(base)) return base
  }

  return fallback
}
