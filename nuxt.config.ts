export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  modules: ['@nuxtjs/tailwindcss'],
  
  ssr: false,
  
  runtimeConfig: {
    public: {
      unsplashAccessKey: process.env.NUXT_PUBLIC_UNSPLASH_ACCESS_KEY || ''
    }
  },
  
  app: {
    baseURL: '/voice-to-picture/',
    buildAssetsDir: 'assets'
  },
  
  nitro: {
    preset: 'static'
  }
})
