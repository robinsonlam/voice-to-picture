export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  modules: ['@nuxtjs/tailwindcss'],
  
  ssr: false,
  
  runtimeConfig: {
    public: {
      unsplashAccessKey: process.env.NUXT_PUBLIC_UNSPLASH_ACCESS_KEY || 'vd2sG9-kH9qUjNXRpkB_5fSp4kJRLQGo8bKdpBOE0oI'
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
