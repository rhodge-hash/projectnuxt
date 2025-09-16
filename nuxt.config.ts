// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  pages: true,
  modules: [
    '@sidebase/nuxt-auth',
  ],
  vite: {
    resolve: {
      alias: {
        'next-auth/core': '/home/roy/Desktop/Today/play2/gemini-integrated-app/node_modules/next-auth/core/index.js',
        '#auth': '/home/roy/Desktop/Today/play2/gemini-integrated-app/node_modules/@sidebase/nuxt-auth/dist/runtime/composables/authjs/useAuth.js',
      },
    },
  },
  runtimeConfig: {
    githubClientId: process.env.GITHUB_CLIENT_ID,
    githubClientSecret: process.env.GITHUB_CLIENT_SECRET,
    nuxtSecret: process.env.NUXT_SECRET,
  },
  nitro: {
    alias: {
      'next-auth/core': '/home/roy/Desktop/Today/play2/gemini-integrated-app/node_modules/next-auth/core/index.js',
    },
  },
  routeRules: {
    // prerender index route by default
    '/': { prerender: true },
  },
});