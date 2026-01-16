import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Katsu Documentation",
  description: "Katsuのドキュメントサイト",
  base: '/VitePress/',
  lang: 'ja-JP',
  locales: {
    root: {
      label: '日本語',
      lang: 'ja'
    },
    en: {
      label: 'English',
      lang: 'en'
    }
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Examples', link: '/markdown-examples' }
    ],

    sidebar: [
      {
        text: 'Examples',
        items: [
          { text: 'Markdown Examples', link: '/markdown-examples' },
          { text: 'Runtime API Examples', link: '/api-examples' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/katsu996/VitePress' }
    ],

    i18n: true,
    editLink: {
      pattern: 'https://github.com/katsu996/VitePress/edit/main/docs/:path',
      text: 'このページを編集'
    },
    lastUpdated: {
      text: 'Updated at',
      formatOptions: {
        dateStyle: 'full',
        timeStyle: 'medium'
      }
    },
    search: {
      provider: 'local'
    }
  },
  lastUpdated: true,
})
