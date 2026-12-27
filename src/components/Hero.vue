<template>
  <section id="top" class="mx-auto grid max-w-5xl items-center gap-12 px-6 pt-16 pb-24 sm:pt-24 md:grid-cols-[1fr_auto]">
    <div class="order-2 md:order-1">
      <p class="fade-up inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 font-mono
                text-xs text-zinc-500 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400">
        <span class="size-1.5 rounded-full bg-sun-400"></span>
        {{ profile.school }}
        <span class="text-zinc-300 dark:text-zinc-700">/</span>
        <Icon name="pin" size="size-3.5" /> {{ profile.location }}
      </p>

      <h1 class="fade-up mt-6 text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl dark:text-zinc-50"
        style="--d: 100ms">
        {{ profile.name }}
      </h1>
      <p class="fade-up mt-2 text-accent-600 dark:text-sun-400 text-xl font-medium sm:text-2xl" style="--d: 200ms">
        {{ profile.role }}
      </p>

      <p class="fade-up mt-6 max-w-xl text-lg leading-relaxed" style="--d: 300ms">{{ profile.intro }}</p>

      <a v-if="profile.availability" href="#contact"
        class="fade-up group mt-6 inline-flex items-center gap-2.5 rounded-lg border border-sun-500 bg-sun-400/35
               px-3.5 py-2 text-sm font-medium text-navy transition hover:bg-sun-400/55
               dark:border-sun-400/60 dark:bg-sun-400/15 dark:text-sun-400 dark:hover:bg-sun-400/25"
        style="--d: 350ms">
        <span class="relative flex size-2">
          <span class="absolute inline-flex size-full animate-ping rounded-full bg-sun-400 opacity-70"></span>
          <span class="relative inline-flex size-2 rounded-full bg-sun-500"></span>
        </span>
        {{ profile.availability }}
        <Icon name="arrow" size="size-3.5" class="transition group-hover:translate-x-0.5" />
      </a>

      <div class="fade-up mt-8 flex flex-wrap items-center gap-3" style="--d: 400ms">
        <a href="#projets"
          class="group inline-flex items-center gap-2 rounded-lg bg-sun-500 px-4 py-2.5 text-sm font-semibold text-navy
                 transition hover:bg-sun-400">
          Voir mes projets <Icon name="arrow" class="transition group-hover:translate-x-0.5" />
        </a>
        <a :href="profile.cv" target="_blank" rel="noopener"
          class="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white/60 px-4 py-2.5 text-sm font-medium
                 text-zinc-800 backdrop-blur-sm transition hover:border-zinc-400 hover:bg-white
                 dark:border-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-900">
          <Icon name="file" /> Mon CV
        </a>
        <span class="mx-1 hidden h-5 w-px bg-zinc-300 sm:block dark:bg-zinc-700"></span>
        <a :href="profile.github" target="_blank" rel="noopener" aria-label="GitHub"
          class="rounded-lg p-2.5 text-zinc-500 transition hover:-translate-y-0.5 hover:text-zinc-900 dark:hover:text-zinc-100">
          <Icon name="github" size="size-5" />
        </a>
        <a :href="profile.linkedin" target="_blank" rel="noopener" aria-label="LinkedIn"
          class="rounded-lg p-2.5 text-zinc-500 transition hover:-translate-y-0.5 hover:text-zinc-900 dark:hover:text-zinc-100">
          <Icon name="linkedin" size="size-5" />
        </a>
      </div>
    </div>

    <!-- Photo sur un cadre décalé, même trait que le logo EB -->
    <div class="fade-up relative order-1 w-fit md:order-2" style="--d: 150ms">
      <div class="absolute inset-0 translate-x-3 translate-y-3 rounded-md border-2 border-sun-500 dark:border-sun-400"></div>
      <img :src="photo" :alt="`Portrait de ${profile.name}`" width="240" height="300"
        class="relative aspect-[4/5] w-40 rounded-md object-cover sm:w-52 md:w-60" />
    </div>
  </section>
</template>

<script setup>
import Icon from './Icon.vue'
import photo from '../assets/enzo.webp'
import { profile } from '../data.js'
</script>
