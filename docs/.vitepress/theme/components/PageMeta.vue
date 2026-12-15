<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

const { frontmatter } = useData()

const tags = computed(() => Array.isArray(frontmatter.value.tags) ? frontmatter.value.tags : [])
const facts = computed(() => {
  const { type, tested, difficulty, time } = frontmatter.value
  if (type !== 'guide') return []
  return [
    ['Tested on', Array.isArray(tested) ? tested.join(' · ') : tested],
    ['Difficulty', difficulty],
    ['Time', time],
  ].filter(([, value]) => value)
})
</script>

<template>
  <div v-if="tags.length || frontmatter.repo" class="page-meta">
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
