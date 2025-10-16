// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  ssr: false,
  devtools: { enabled: false },
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxt/image',
    '@nuxt/fonts',
  ],
  css: ['~/assets/css/main.css'],
  fonts: {
    families: [
      { name: 'Noto Sans', provider: 'google' },
    ],
  },
});
