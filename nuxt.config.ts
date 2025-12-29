// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/supabase', '@pinia/nuxt'],
  css: ['vue-sonner/style.css'],
  supabase: {
    redirect: true,
    redirectOptions: {
      login: '/login',
      callback: '/confirm',
      exclude: ['/esqueci-senha', '/redefinir-senha']
    }
  },
  // Fix dev WebSocket (Vite HMR) port conflict to allow DevTools/Pinia
  vite: {
    server: {
      hmr: {
        port: 24680
      }
    }
  },
  devServer: {
    port: 3001
  }
})