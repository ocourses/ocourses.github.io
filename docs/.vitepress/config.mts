import { defineConfig } from 'vitepress'
import { nav } from '../../design-tokens/vitepress/nav'

export default defineConfig({
  title: 'Olivier Cots — Courses',
  cleanUrls: true,
  head: [['link', { rel: 'icon', href: '/favicon.svg' }]],
  themeConfig: {
    logo: '/favicon.svg',
    socialLinks: [{ icon: 'github', link: 'https://github.com/ocourses' }],
    footer: { message: 'Olivier Cots — IRIT (UMR CNRS 5505), Toulouse INP-ENSEEIHT', copyright: '© Olivier Cots' },
  },
  locales: {
    root: { label: 'English', lang: 'en', description: 'Course material of Olivier Cots', themeConfig: { nav: nav('en', 'courses') } },
    fr: { label: 'Français', lang: 'fr', description: "Supports de cours d'Olivier Cots", themeConfig: { nav: nav('fr', 'courses') } },
  },
})
