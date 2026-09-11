<script setup lang="ts">
import { homeCards } from '../../data/homeCards'
import HomeCard from './HomeCard.vue'
import ContentList from './ContentList.vue'
import { useData, withBase } from 'vitepress'
const { site } = useData()
</script>

<template>
  <div class="home">
    <section class="hero">
      <img class="hero-logo" :src="withBase('/logo.svg')" alt="" />
      <h1 class="hero-title">{{ site.title }}</h1>
      <p class="hero-tagline">Practical notes on reverse engineering, self-hosting, Linux, and security labs.</p>
    </section>

    <section class="home-latest" aria-labelledby="latest-heading">
      <div class="home-section-heading">
        <div>
          <p class="home-eyebrow">Recently published</p>
          <h2 id="latest-heading">Latest writing</h2>
        </div>
        <a href="#explore-heading">Browse sections</a>
      </div>
      <ContentList :limit="3" compact />
    </section>

    <section class="home-explore" aria-labelledby="explore-heading">
      <div class="home-section-heading">
        <div>
          <p class="home-eyebrow">Explore</p>
          <h2 id="explore-heading">Browse by section</h2>
        </div>
      </div>
      <div class="home-grid">
        <HomeCard
          v-for="c in homeCards"
          :key="c.link"
          :icon="c.icon"
          :title="c.title"
          :details="c.details"
          :link="c.link"
        />
      </div>
    </section>
  </div>
</template>
