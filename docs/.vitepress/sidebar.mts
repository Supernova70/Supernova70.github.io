import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import type { DefaultTheme } from 'vitepress'

interface PageInfo {
  text: string
  link: string
  tags: string[]
  date: string
}

const docsRoot = resolve(process.cwd(), 'docs')

function field(source: string, name: string): string {
  const match = source.match(new RegExp(`^${name}:\\s*["']?(.+?)["']?\\s*$`, 'm'))
  return match?.[1]?.trim() ?? ''
}

function pageInfo(section: string): PageInfo[] {
  const directory = resolve(docsRoot, section)
  if (!existsSync(directory)) return []

  return readdirSync(directory)
    .filter(name => name.endsWith('.md') && name !== 'index.md' && !name.startsWith('_'))
    .map((name) => {
      const source = readFileSync(resolve(directory, name), 'utf8')
      const title = field(source, 'title') || name.replace(/\.md$/, '').replaceAll('-', ' ')
      const rawTags = field(source, 'tags').replace(/^\[/, '').replace(/\]$/, '')
      return {
        text: title.replace(/^HTB\s+|^THM\s+/, ''),
        link: `/${section}/${name.replace(/\.md$/, '')}`,
        tags: rawTags.split(',').map(tag => tag.trim()).filter(Boolean),
        date: field(source, 'date'),
      }
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.text.localeCompare(b.text))
}

function items(pages: PageInfo[]): DefaultTheme.SidebarItem[] {
  return pages.map(({ text, link }) => ({ text, link }))
}

export function buildSidebar(): DefaultTheme.Sidebar {
  const writeups = pageInfo('writeups')
    .filter(page => !['/writeups/htb', '/writeups/thm', '/writeups/labs'].includes(page.link))

  const htb = writeups.filter(page => page.tags.includes('htb'))
  const thm = writeups.filter(page => page.tags.some(tag => ['thm', 'tryhackme'].includes(tag)))
  const ctf = writeups.filter(page => page.tags.includes('ctf'))
  const reverseEngineering = writeups.filter(page => page.tags.some(tag => ['reverse-engineering', 're'].includes(tag)))

  return {
    '/guides/': [{
      text: 'Guides',
      items: [{ text: 'All guides', link: '/guides/' }, ...items(pageInfo('guides'))],
    }],
    '/projects/': [{
      text: 'Projects',
      items: [{ text: 'All projects', link: '/projects/' }, ...items(pageInfo('projects'))],
    }],
    '/blog/': [{
      text: 'Blog',
      items: [{ text: 'All posts', link: '/blog/' }, ...items(pageInfo('blog'))],
    }],
    '/writeups/': [
      {
        text: 'Labs',
        items: [
          { text: 'HackTheBox', link: '/writeups/htb', collapsed: true, items: items(htb) },
          { text: 'TryHackMe', link: '/writeups/thm', collapsed: true, items: items(thm) },
        ],
      },
      { text: 'CTF', items: items(ctf) },
      { text: 'Reverse Engineering', items: items(reverseEngineering) },
    ],
  }
}
