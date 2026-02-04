// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', 'vue-formik-nuxt3'],
  css: ['~/assets/styles/form.css'],
  app: {
    head: {
      title: 'Vue Formik Nuxt 3 Example',
    },
  },
})
