<template>
  <SiteHeader />

  <main>
    <div class="border-b-4 border-sun-500 bg-sky-band dark:bg-navy">
      <Hero />
    </div>
    <Projects />
    <div class="bg-sky-band">
      <Skills />
    </div>
    <Parcours />
    <Contact />
  </main>

  <footer class="border-t border-zinc-200 dark:border-zinc-800">
    <div class="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-8 text-sm text-zinc-500 sm:flex-row sm:justify-between">
      <p>© {{ year }} {{ profile.name }}</p>
      <a href="#top" class="inline-flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-zinc-100">
        Retour en haut <Icon name="arrow" size="size-3.5" class="-rotate-90" />
      </a>
    </div>
  </footer>
</template>

<script setup>
import SiteHeader from './components/SiteHeader.vue'
import Hero from './components/Hero.vue'
import Projects from './components/Projects.vue'
import Skills from './components/Skills.vue'
import Parcours from './components/Parcours.vue'
import Contact from './components/Contact.vue'
import Icon from './components/Icon.vue'
import { profile } from './data.js'

const year = new Date().getFullYear()
</script>
