import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative, resolve, sep } from 'node:path'

const siteUrl = 'https://supernova70.github.io'
const docsDir = resolve('docs')
const outputFile = resolve('docs/.vitepress/dist/rss.xml')
const sections = new Set(['blog', 'guides', 'projects', 'writeups'])

function markdownFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name)
    if (entry.isDirectory() && entry.name !== '.vitepress' && entry.name !== 'public') return markdownFiles(path)
    return entry.isFile() && entry.name.endsWith('.md') ? [path] : []
  })
}

function frontmatter(source) {
  const block = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!block) return {}
  const value = (name) => {
    const match = block[1].match(new RegExp(`^${name}:\\s*["']?(.+?)["']?\\s*$`, 'm'))
    return match?.[1]?.trim()
  }
  return {
    title: value('title'),
    description: value('description'),
    date: value('date'),
    draft: value('draft') === 'true',
    listing: value('listing') !== 'false',
  }
}

function escapeXml(value = '') {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

const entries = markdownFiles(docsDir)
  .map((file) => {
    const path = relative(docsDir, file).split(sep).join('/')
    const section = path.split('/')[0]
    const meta = frontmatter(readFileSync(file, 'utf8'))
    if (!sections.has(section) || path.endsWith('/index.md') || path.startsWith('_') || meta.draft || !meta.listing || !meta.title || !meta.date) return null
    const route = `/${path.replace(/\.md$/, '')}`
    return { ...meta, url: `${siteUrl}${route}` }
  })
  .filter(Boolean)
  .sort((a, b) => b.date.localeCompare(a.date))

const items = entries.map((entry) => `    <item>
      <title>${escapeXml(entry.title)}</title>
      <link>${escapeXml(entry.url)}</link>
      <guid isPermaLink="true">${escapeXml(entry.url)}</guid>
      <description>${escapeXml(entry.description)}</description>
      <pubDate>${new Date(`${entry.date}T00:00:00Z`).toUTCString()}</pubDate>
    </item>`).join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Supernova70</title>
    <link>${siteUrl}/</link>
    <description>Practical notes on reverse engineering, self-hosting, Linux, and security labs.</description>
    <language>en-US</language>
    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`

writeFileSync(outputFile, xml)
console.log(`RSS: ${entries.length} entries → ${outputFile}`)
