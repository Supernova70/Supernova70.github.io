<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps<{
  title: string
  href: string
  badge?: string   // e.g. "Very Easy", "HTB", "CTF"
  date?: string    // ISO date string for display
  tags?: string[]
  repo?: string    // optional GitHub link → "View on GitHub" button
}>()

const formattedDate = computed(() => {
  if (!props.date) return null
  const date = /^\d{4}-\d{2}-\d{2}$/.test(props.date)
    ? new Date(`${props.date}T00:00:00Z`)
    : new Date(props.date)
  if (Number.isNaN(date.getTime())) return props.date
  return new Intl.DateTimeFormat('en-US', {
    month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  }).format(date)
})
</script>

<template>
  <article class="vp-card">
    <div class="vp-card-inner">
      <div v-if="badge" class="vp-card-badge">{{ badge }}</div>
      <h2 class="vp-card-title">
        <a :href="withBase(href)" class="vp-card-title-link">{{ title }}</a>
      </h2>
      <p class="vp-card-details"><slot /></p>
      <div v-if="date || (tags && tags.length) || repo" class="vp-card-footer">
        <div v-if="tags && tags.length" class="vp-card-tags" aria-label="Topics">
          <span v-for="tag in tags" :key="tag" class="tag-pill">{{ tag }}</span>
        </div>
        <div class="vp-card-meta">
          <time v-if="formattedDate" :datetime="date" class="vp-card-date">{{ formattedDate }}</time>
          <a v-if="repo" :href="repo" class="vp-card-repo" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </div>
  </article>
</template>
