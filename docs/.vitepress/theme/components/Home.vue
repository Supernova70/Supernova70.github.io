<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import { ArrowRight, Github } from 'lucide-vue-next'

const { frontmatter } = useData()
</script>

<template>
  <main class="journal">
    <section class="intro">
      <div class="wrap">
        <h1>Supernova<span>70</span></h1>
        <p class="bio">I reverse engineer devices, run a home lab, and write about Linux, security, and the things I build.</p>
        <div class="actions">
          <a :href="withBase('/projects/')">View projects <ArrowRight :size="17" /></a>
          <a href="https://github.com/Supernova70"><Github :size="17" /> GitHub</a>
        </div>
      </div>
    </section>
    <a v-if="frontmatter.featured" class="wrap spotlight" :href="withBase(frontmatter.featured.link)">
      <div>
        <strong>{{ frontmatter.featured.title }}</strong>
        <p>{{ frontmatter.featured.description }}</p>
      </div>
      <span>Read the case study <ArrowRight :size="17" /></span>
    </a>
  </main>
</template>
