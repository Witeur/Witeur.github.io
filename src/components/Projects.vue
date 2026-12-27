<template>
  <section id="projets" class="mx-auto max-w-5xl px-6 py-20">
    <SectionTitle>Projets</SectionTitle>

    <div v-reveal role="tablist" aria-label="Filtrer les projets"
      class="mb-8 inline-flex max-w-full gap-1 overflow-x-auto rounded-lg border border-zinc-200 bg-white/70 p-1 backdrop-blur-sm
             dark:border-zinc-800 dark:bg-zinc-900/70">
      <button v-for="f in filters" :key="f.id" type="button" role="tab" :aria-selected="filter === f.id"
        @click="filter = f.id"
        class="shrink-0 rounded-md px-3 py-1.5 text-sm font-medium transition"
        :class="filter === f.id
          ? 'bg-zinc-900 text-white shadow-sm dark:bg-sun-400 dark:text-navy'
          : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'">
        {{ f.label }}
        <span class="ml-1 font-mono text-xs opacity-60">{{ count(f.id) }}</span>
      </button>
    </div>

    <div class="divide-y divide-zinc-200 dark:divide-zinc-800">
      <article v-for="p in visible" :key="p.title" v-reveal
        class="grid gap-x-8 gap-y-3 py-8 first:pt-0 md:grid-cols-[13rem_1fr]">
        <div>
          <p class="text-sm text-zinc-500 dark:text-zinc-400">{{ p.context }}</p>
          <img v-if="p.image" :src="p.image" :alt="`Capture du projet ${p.title}`" loading="lazy"
            class="mt-3 aspect-[16/9] w-full max-w-sm rounded-md border border-zinc-200 object-cover object-top dark:border-zinc-800" />
        </div>

        <div>
          <h3 class="text-xl font-semibold text-zinc-900 dark:text-zinc-100">{{ p.title }}</h3>
          <p class="mt-2 max-w-2xl leading-relaxed">{{ p.description }}</p>
          <ul class="mt-3 flex flex-wrap gap-1.5">
            <li v-for="tag in p.tags" :key="tag"
              class="rounded bg-sky-band px-2 py-0.5 text-xs font-medium text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100">
              {{ tag }}
            </li>
          </ul>

          <div v-if="p.repo || p.download || p.link" class="mt-4 flex flex-wrap gap-5 text-sm font-medium">
            <a v-if="p.link" :href="p.link" target="_blank" rel="noopener" :class="linkClass">
              <Icon name="external" /> {{ p.linkLabel || 'Voir le projet' }}
            </a>
            <a v-if="p.repo" :href="p.repo" target="_blank" rel="noopener" :class="linkClass">
              <Icon name="github" /> Code
            </a>
            <a v-if="p.download" :href="p.download" download :class="linkClass">
              <Icon name="download" /> Télécharger
            </a>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import Icon from './Icon.vue'
import SectionTitle from './SectionTitle.vue'
import { computed, ref } from 'vue'
import { projects } from '../data.js'

const filters = [
  { id: 'all', label: 'Tous' },
  { id: 'cyber', label: 'Cybersécurité' },
  { id: 'hackathon', label: 'Hackathons' },
  { id: 'dev', label: 'Développement' },
]
const filter = ref('all')
const visible = computed(() =>
  filter.value === 'all' ? projects : projects.filter((p) => p.category === filter.value),
)
const count = (id) => (id === 'all' ? projects.length : projects.filter((p) => p.category === id).length)

const linkClass =
  'inline-flex items-center gap-1.5 text-accent-600 underline-offset-4 hover:underline dark:text-accent-400'
</script>
