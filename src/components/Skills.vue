<template>
  <section id="competences" class="mx-auto max-w-5xl px-6 py-20">
    <SectionTitle>Compétences</SectionTitle>

    <div class="space-y-10">
      <div v-for="group in skillGroups" :key="group.title" v-reveal class="grid gap-x-8 gap-y-4 md:grid-cols-[13rem_1fr]">
        <h3 class="font-semibold text-zinc-900 dark:text-zinc-100">{{ group.title }}</h3>
        <ul class="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
          <li v-for="item in group.items" :key="item.name" class="flex items-start gap-2.5 text-sm">
            <svg v-if="item.icon" viewBox="0 0 24 24" aria-hidden="true"
              class="mt-0.5 size-4 shrink-0 fill-accent-600 dark:fill-sun-400">
              <path :d="item.icon.path" />
            </svg>
            <Icon v-else :name="item.fallback" class="mt-0.5 text-accent-600 dark:text-sun-400" />
            <span>
              <span class="font-medium text-zinc-900 dark:text-zinc-100">{{ item.name }}</span>
              <span v-if="item.hint" class="block text-xs text-zinc-600 dark:text-zinc-400">{{ item.hint }}</span>
            </span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup>
import Icon from './Icon.vue'
import SectionTitle from './SectionTitle.vue'
import { skillGroups } from '../data.js'
</script>
