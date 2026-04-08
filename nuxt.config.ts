// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/google-fonts'],
  googleFonts: {
    families: {
      'Raleway': [100, 200, 300, 400, 500, 600, 700, 800],
      'DM+Sans': [300, 400, 500],
    },
    display: 'swap',
  },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'Studio Bolzoni — Arquitetura e Interiores',
      meta: [
        { name: 'description', content: 'Projetos autorais de arquitetura e interiores com aquela "bossa" que a gente ama. Por Nicole Bolzoni, criando espaços que acolhem e inspiram.' },
        { name: 'theme-color', content: '#F5F1EC' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
    },
  },
})