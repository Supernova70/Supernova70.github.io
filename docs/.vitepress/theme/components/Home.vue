<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import { ArrowRight, BookOpen, ChevronDown, FileTerminal, FolderGit2, Github, PenLine, Terminal } from 'lucide-vue-next'
import { data, type ContentItem } from '../../data/content.data'

const categories = {
  projects: { label: 'Projects', icon: FolderGit2, type: 'Project' },
  writeups: { label: 'Writeups', icon: FileTerminal, type: 'Writeup' },
  guides: { label: 'Guides', icon: BookOpen, type: 'Guide' },
  blog: { label: 'Blog', icon: PenLine, type: 'Blog' },
}
const active = ref<ContentItem['section'] | 'all'>('all')
const limit = ref(6)
const entries = computed(() => active.value === 'all' ? data : data.filter(item => item.section === active.value))
const dateFormat = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

onMounted(() => {
  const params = new URLSearchParams(location.search)
  const section = params.get('section') as ContentItem['section'] | null
  if (section && Object.hasOwn(categories, section)) active.value = section
  const count = Number(params.get('count'))
  if (count > 6 && Number.isInteger(count)) limit.value = Math.min(count, entries.value.length)
})

watch([active, limit], ([section, count]) => {
  const url = new URL(location.href)
  if (section === 'all') url.searchParams.delete('section')
  else url.searchParams.set('section', section)
  if (count <= 6) url.searchParams.delete('count')
  else url.searchParams.set('count', String(count))
  history.replaceState(history.state, '', url)
})

async function showMore() {
  const firstNew = limit.value
  limit.value = Math.min(entries.value.length, firstNew + 6)
  await nextTick()
  document.querySelectorAll<HTMLAnchorElement>('.feed .entry')[firstNew]?.focus()
}
</script>

<template>
  <main class="journal">
    <section class="intro">
      <div class="wrap">
        <p class="role"><Terminal :size="19" /> Cybersecurity student</p>
        <h1>Supernova<span>70</span></h1>
        <p class="bio">I reverse engineer devices, run a home lab, and write about Linux, security, and the things I build.</p>
        <div class="actions">
          <a :href="withBase('/projects/')">View projects <ArrowRight :size="17" /></a>
          <a href="https://github.com/Supernova70"><Github :size="17" /> GitHub</a>
        </div>
      </div>
    </section>
    <section class="wrap feed" aria-labelledby="recent">
      <header>
        <h2 id="recent">Latest posts</h2>
        <div class="filters" role="group" aria-label="Filter posts" @click="limit = 6">
          <button :aria-pressed="active === 'all'" @click="active = 'all'">All</button>
          <button v-for="(category, key) in categories" :key="key" :aria-pressed="active === key" @click="active = key">{{ category.label }}</button>
        </div>
      </header>
      <div aria-live="polite">
        <p v-if="!entries.length" class="empty">No {{ active }} published yet.</p>
        <a v-for="item in entries.slice(0, limit)" :key="item.url" class="entry" :class="item.section" :href="withBase(item.url)">
          <span class="symbol"><component :is="categories[item.section].icon" :size="21" /></span>
          <div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
          </div>
          <span class="kind">{{ categories[item.section].type }}</span>
          <time :datetime="item.date">{{ item.date && dateFormat.format(new Date(item.date)) }}</time>
          <ArrowRight class="arrow" :size="17" />
        </a>
      </div>
      <button v-if="entries.length > limit" class="more" @click="showMore">Show more <ChevronDown :size="16" /></button>
    </section>
  </main>
</template>
