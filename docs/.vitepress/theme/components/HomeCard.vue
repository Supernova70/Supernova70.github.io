<script setup lang="ts">
import { withBase } from 'vitepress'
import { BookOpen, FileTerminal, FolderGit2, Library, User } from 'lucide-vue-next'

const props = defineProps<{
  icon: string; title: string; details: string; link: string
}>()

const iconMap = { BookOpen, FileTerminal, FolderGit2, Library, User }
const iconName = props.icon.split('-').map(s => s[0].toUpperCase() + s.slice(1)).join('')
const IconComp = iconMap[iconName as keyof typeof iconMap] ?? FileTerminal
</script>

<template>
  <a :href="withBase(link)" class="home-card">
    <span class="home-card-icon"><component :is="IconComp" :size="22" /></span>
    <h2 class="home-card-title">{{ title }}</h2>
    <p class="home-card-details">{{ details }}</p>
  </a>
</template>
