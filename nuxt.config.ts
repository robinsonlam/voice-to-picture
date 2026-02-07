export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  modules: ['@nuxtjs/tailwindcss'],
  
  ssr: false,
  
  app: {
    baseURL: '/voice-to-picture/',
    buildAssetsDir: 'assets'
  },
  
  nitro: {
    preset: 'static'
  }
})
