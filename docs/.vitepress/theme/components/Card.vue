<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps<{
  title: string
  href: string
  badge?: string
  date?: string
  tags?: string[]
  repo?: string
  grouped?: boolean
}>()

const formattedDate = computed(() => {
  if (!props.date) return null
  const date = new Date(props.date)
  if (Number.isNaN(date.getTime())) return props.date
  return date.toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  })
})
</script>

<template>
  <article class="vp-card">
    <div v-if="formattedDate || badge" class="vp-card-meta">
      <time v-if="formattedDate" :datetime="date">{{ formattedDate }}</time>
      <span v-if="badge" class="vp-card-badge">{{ badge }}</span>
    </div>
    <div class="vp-card-inner">
      <component :is="grouped ? 'h3' : 'h2'" class="vp-card-title">
        <a :href="withBase(href)" class="vp-card-title-link">{{ title }}</a>
      </component>
      <p v-if="$slots.default" class="vp-card-details"><slot /></p>
      <div v-if="tags?.length || repo" class="vp-card-footer">
        <span v-for="tag in tags" :key="tag" class="topic-label">{{ tag }}</span>
        <a v-if="repo" :href="repo" class="repo-link" :aria-label="`${title} on GitHub`" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </div>
    </div>
    <svg class="vp-card-arrow" aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M2 10h15m-6-6 6 6-6 6" />
    </svg>
  </article>
</template>
