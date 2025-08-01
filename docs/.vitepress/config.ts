import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/darkness-docs/', // <- NAZWA REPO!
  title: 'DarknessRP',
  description: 'DarknessRP - Dokumentacja',
  head: [['link', { rel: 'icon', href: '/logo.png', type: 'image/png' }]],
  themeConfig: {
    logo: '/logo.png',
    siteTitle: 'DarknessRP',
    footer: { message: '© 2025 asapuptown' }
  }
})
