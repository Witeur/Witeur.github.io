<template>
  <section id="parcours" class="mx-auto max-w-5xl px-6 py-20">
    <SectionTitle>Parcours</SectionTitle>

    <div class="grid gap-12 md:grid-cols-2">
      <div v-reveal class="space-y-4 text-base leading-relaxed">
        <h3 class="text-sm font-medium text-zinc-900 dark:text-zinc-100">À propos</h3>
        <p v-for="(para, i) in profile.about" :key="i">{{ para }}</p>
      </div>

      <div class="space-y-10">
        <div v-for="block in timelines" :key="block.title">
          <h3 class="text-sm font-medium text-zinc-900 dark:text-zinc-100">{{ block.title }}</h3>
          <ol class="mt-4 space-y-6 border-l border-zinc-200 dark:border-zinc-800">
            <li v-for="(e, i) in block.items" :key="e.title" v-reveal="i * 120" class="relative pl-6">
              <span v-if="i === 0" class="absolute top-1.5 -left-[5px] size-2.5 animate-ping rounded-full bg-sun-400 opacity-50"></span>
              <span class="absolute top-1.5 -left-[5px] size-2.5 rounded-full ring-4 ring-zinc-50 dark:ring-zinc-950"
                :class="i === 0 ? 'bg-sun-500' : 'bg-zinc-300 dark:bg-zinc-700'"></span>
              <p class="font-mono text-xs text-zinc-500 dark:text-zinc-400">{{ e.period }}</p>
              <p class="mt-0.5 font-medium text-zinc-900 dark:text-zinc-100">{{ e.title }}</p>
              <p v-if="e.place" class="text-sm text-zinc-500 dark:text-zinc-400">{{ e.place }}</p>
              <p v-if="e.text" class="mt-2 text-sm leading-relaxed">{{ e.text }}</p>
              <ul v-if="e.tags" class="mt-3 flex flex-wrap gap-1.5">
                <li v-for="tag in e.tags" :key="tag"
                  class="rounded-md bg-sky-band px-2 py-0.5 text-xs font-medium text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100">
                  {{ tag }}
                </li>
              </ul>
            </li>
          </ol>
        </div>
      </div>
    </div>

    <div class="mt-12 grid gap-4 sm:grid-cols-3">
      <div v-for="(l, i) in languages" :key="l.name" v-reveal="i * 100"
        class="rounded-xl border border-zinc-200 bg-white/80 p-5 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/80">
        <p class="font-mono text-xs text-zinc-500 dark:text-zinc-400">Langue</p>
        <p class="mt-1 font-medium text-zinc-900 dark:text-zinc-100">{{ l.name }}</p>
        <p class="text-sm">{{ l.level }}</p>
      </div>

      <a v-for="c in certifications" :key="c.name" :href="c.file" target="_blank" rel="noopener" v-reveal="200"
        class="card group rounded-xl border border-zinc-200 bg-white/80 p-5 backdrop-blur-sm transition hover:-translate-y-1 hover:border-zinc-300
               dark:border-zinc-800 dark:bg-zinc-900/80 dark:hover:border-zinc-700">
        <p class="font-mono text-xs text-zinc-500 dark:text-zinc-400">Certification · {{ c.date }}</p>
        <p class="mt-1 font-medium text-zinc-900 dark:text-zinc-100">{{ c.name }}</p>
        <p class="inline-flex items-center gap-1 text-sm text-accent-600 dark:text-accent-400">
          Voir le certificat <Icon name="arrow" size="size-3.5" class="transition group-hover:translate-x-0.5" />
        </p>
      </a>
    </div>
  </section>
</template>

<script setup>
import Icon from './Icon.vue'
import SectionTitle from './SectionTitle.vue'
import { profile, experience, education, languages, certifications } from '../data.js'

const timelines = [
  { title: 'Expérience', items: experience },
  { title: 'Formation', items: education },
]
</script>
