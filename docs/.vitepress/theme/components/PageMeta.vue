<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

const { frontmatter } = useData()

function formatDate(value?: Date | string) {
  if (!value) return null
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return null
  return {
    iso: date.toISOString().slice(0, 10),
    label: date.toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
    }),
  }
}

const published = computed(() => formatDate(frontmatter.value.date))
const tags = computed(() => Array.isArray(frontmatter.value.tags) ? frontmatter.value.tags : [])
const facts = computed(() => {
  const { type, tested, updated, difficulty, time } = frontmatter.value
  if (type !== 'guide') return []
  return [
    ['Last verified', (formatDate(updated) ?? published.value)?.label],
    ['Tested on', Array.isArray(tested) ? tested.join(' · ') : tested],
    ['Difficulty', difficulty],
    ['Time', time],
  ].filter(([, value]) => value)
})
</script>

<template>
  <div v-if="published || tags.length || frontmatter.repo" class="page-meta">
    <time v-if="published" :datetime="published.iso">{{ published.label }}</time>
    <span v-for="tag in tags" :key="tag" class="topic-label">{{ tag }}</span>
    <a v-if="frontmatter.repo" :href="frontmatter.repo" class="repo-link" target="_blank" rel="noopener noreferrer">
      View on GitHub <span aria-hidden="true">↗</span>
    </a>
  </div>

  <dl v-if="facts.length" class="guide-facts" aria-label="Guide details">
    <div v-for="[label, value] in facts" :key="label">
      <dt>{{ label }}</dt>
      <dd>{{ value }}</dd>
    </div>
  </dl>
</template>
