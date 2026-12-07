// Static site generation: every page is rendered to HTML at build time.
// Interactive parts (step player, flashcards, interview deck) are Vue islands.
import { defineConfig } from 'astro/config'
import vue from '@astrojs/vue'
import sitemap from '@astrojs/sitemap'
import { SITE } from './src/site.js'

export default defineConfig({
  site: SITE,
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'directory' },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh'],
    routing: { prefixDefaultLocale: false }
  },
  integrations: [
    vue(),
    sitemap({
      filter: (page) => !page.includes('/present') && !page.includes('/og/'),
      i18n: { defaultLocale: 'en', locales: { en: 'en', zh: 'zh-Hant' } }
    })
  ]
})
