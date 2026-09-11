<script setup lang="ts">
import { computed } from 'vue'
import { data as content, type ContentItem } from '../../data/content.data'
import Card from './Card.vue'

const props = withDefaults(defineProps<{
  section?: ContentItem['section']
  tag?: string
  limit?: number
  grouped?: boolean
  compact?: boolean
}>(), {
  grouped: false,
  compact: false,
})

const sectionNames: Record<ContentItem['section'], string> = {
  guides: 'Guide',
  writeups: 'Writeup',
  projects: 'Project',
  blog: 'Blog',
}

const filtered = computed(() => {
  const items = content.filter((item) => {
    if (props.section && item.section !== props.section) return false
    if (props.tag && !item.tags.includes(props.tag)) return false
    return true
  })
  return props.limit ? items.slice(0, props.limit) : items
})

const groups = computed(() => {
  if (!props.grouped) return []

  const definitions = [
    { title: 'Labs', match: (item: ContentItem) => item.tags.some(tag => ['htb', 'thm', 'tryhackme'].includes(tag)) },
    { title: 'CTF', match: (item: ContentItem) => item.tags.includes('ctf') },
    { title: 'Reverse engineering', match: (item: ContentItem) => item.tags.includes('reverse-engineering') || item.tags.includes('re') },
  ]
  const claimed = new Set<string>()
  const result = definitions.map((group) => {
    const items = filtered.value.filter(item => group.match(item))
    items.forEach(item => claimed.add(item.url))
    return { title: group.title, items }
  }).filter(group => group.items.length > 0)

  const other = filtered.value.filter(item => !claimed.has(item.url))
  if (other.length) result.push({ title: 'Other', items: other })
  return result
})

function badgeFor(item: ContentItem): string {
  if (item.badge) return item.badge
  if (!props.section || props.compact) return sectionNames[item.section]
  return ''
}

function tagsFor(item: ContentItem): string[] {
  if (props.compact) return []

  const badgeWords = (item.badge ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .split(' ')
    .filter(Boolean)

  return item.tags
    .filter((tag) => {
      const words = tag.toLowerCase().replace(/[^a-z0-9]+/g, ' ').split(' ')
      return !words.every(word => badgeWords.includes(word))
    })
    .slice(0, props.section === 'projects' ? 2 : 3)
}
</script>

<template>
  <div v-if="filtered.length === 0" class="content-empty">
    No entries yet. The first one is being prepared.
  </div>

  <template v-else-if="grouped">
    <section v-for="group in groups" :key="group.title" class="content-group">
      <h2>{{ group.title }}</h2>
      <div
        class="vp-grid content-list"
        :class="[`content-list--${section ?? 'all'}`, { 'vp-grid-compact': compact }]"
      >
        <Card
          v-for="item in group.items"
          :key="item.url"
          :title="item.title"
          :href="item.url"
          :badge="badgeFor(item)"
          :date="item.date"
          :tags="tagsFor(item)"
          :repo="item.repo"
        >
          {{ item.description }}
        </Card>
      </div>
    </section>
  </template>

  <div
    v-else
    class="vp-grid content-list"
    :class="[`content-list--${section ?? 'all'}`, { 'vp-grid-compact': compact }]"
  >
    <Card
      v-for="item in filtered"
      :key="item.url"
      :title="item.title"
      :href="item.url"
      :badge="badgeFor(item)"
      :date="item.date"
      :tags="tagsFor(item)"
      :repo="item.repo"
    >
      {{ item.description }}
    </Card>
  </div>
</template>
