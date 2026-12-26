import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Katsu Documentation",
  description: "Katsuのドキュメントサイト",
  base: '/test_VitePress/',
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
      { icon: 'github', link: 'https://github.com/katsu996/test_VitePress' }
    ],

    i18n: true,
    editLink: {
      pattern: 'https://github.com/katsu996/test_VitePress/edit/main/docs/:path',
      text: 'このページを編集'
    },
    lastUpdated: {
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'short'
      }
    },
    search: {
      provider: 'local'
    }
  },
  lastUpdated: true,
})
