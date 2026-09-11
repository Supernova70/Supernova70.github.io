import { createContentLoader } from 'vitepress'

export interface ContentItem {
  title: string
  description: string
  url: string
  section: 'guides' | 'writeups' | 'projects' | 'blog'
  date?: string
  updated?: string
  tags: string[]
  badge?: string
  repo?: string
}

function asIsoDate(value: unknown): string | undefined {
  if (value == null) return undefined
  const date = value instanceof Date ? value : new Date(String(value))
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString().slice(0, 10)
}

export default createContentLoader('**/*.md', {
  excerpt: false,
  transform(rawData): ContentItem[] {
    return rawData
      .filter(({ url, frontmatter }) => {
        const section = url.split('/').filter(Boolean)[0]
        return ['guides', 'writeups', 'projects', 'blog'].includes(section)
          && !url.endsWith('/')
          && frontmatter.draft !== true
          && frontmatter.listing !== false
      })
      .map(({ url, frontmatter }) => ({
        title: String(frontmatter.title ?? 'Untitled'),
        description: String(frontmatter.description ?? ''),
        url,
        section: url.split('/').filter(Boolean)[0] as ContentItem['section'],
        date: asIsoDate(frontmatter.date),
        updated: asIsoDate(frontmatter.updated),
        tags: Array.isArray(frontmatter.tags) ? frontmatter.tags.map(String) : [],
        badge: frontmatter.badge ? String(frontmatter.badge) : undefined,
        repo: frontmatter.repo ? String(frontmatter.repo) : undefined,
      }))
      .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
  },
})

declare const data: ContentItem[]
export { data }
