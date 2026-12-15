import { defineConfig } from 'vitepress'
import { buildSidebar } from './sidebar.mts'

const siteUrl = 'https://supernova70.github.io'

function pageUrl(relativePath: string): string {
  if (relativePath === 'index.md') return `${siteUrl}/`
  if (relativePath.endsWith('/index.md')) {
    return `${siteUrl}/${relativePath.replace(/index\.md$/, '')}`
  }
  return `${siteUrl}/${relativePath.replace(/\.md$/, '')}`
}

export default defineConfig({
  title: 'Supernova70',
  description: 'Practical notes on reverse engineering, self-hosting, Linux, and security labs.',
  lang: 'en-US',
  appearance: 'dark',
  base: '/',
  cleanUrls: true,
  lastUpdated: true,
  srcExclude: ['**/_*.md'],
  sitemap: { hostname: siteUrl },

  head: [
    ['link', { rel: 'icon', href: '/logo.svg' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: 'Supernova70 RSS', href: '/rss.xml' }],
    ['meta', { property: 'og:image', content: `${siteUrl}/og.png` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: `${siteUrl}/og.png` }],
  ],

  transformHead({ pageData }) {
    const canonical = pageUrl(pageData.relativePath)
    const title = pageData.relativePath === 'index.md'
      ? 'Supernova70'
      : pageData.title ? `${pageData.title} | Supernova70` : 'Supernova70'
    const description = pageData.description || 'Practical notes on reverse engineering, self-hosting, Linux, and security labs.'
    const isArticle = /^(blog|guides|projects|writeups)\//.test(pageData.relativePath)

    return [
      ['link', { rel: 'canonical', href: canonical }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:type', content: isArticle ? 'article' : 'website' }],
      ['meta', { property: 'og:url', content: canonical }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }],
    ]
  },

  themeConfig: {
    logo: '/logo.svg',

    nav: [
      { text: 'Projects', link: '/projects/' },
      { text: 'Writeups', link: '/writeups/' },
      { text: 'Guides', link: '/guides/' },
      { text: 'Blog', link: '/blog/' },
      { text: 'About', link: '/about' },
    ],

    sidebar: buildSidebar(),
    outline: { level: [2, 3], label: 'On this page' },

    lastUpdated: {
      text: 'Last updated',
      formatOptions: { dateStyle: 'medium' },
    },

    docFooter: {
      prev: '← Previous',
      next: 'Next →',
    },

    search: { provider: 'local' },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Supernova70' },
    ],

    editLink: {
      pattern: 'https://github.com/Supernova70/Supernova70.github.io/edit/main/docs/:path',
      text: 'Edit this page on GitHub',
    },

    footer: {
      message: '<a href="/rss.xml">RSS feed</a> · <a href="https://github.com/Supernova70">GitHub</a>',
      copyright: `© ${new Date().getFullYear()} Supernova70`,
    },

    externalLinkIcon: true,
  },
})
