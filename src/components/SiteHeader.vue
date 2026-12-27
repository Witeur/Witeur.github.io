<template>
  <header class="sticky top-0 z-50 border-b border-zinc-200/70 bg-zinc-50/80 backdrop-blur-md
                 dark:border-zinc-800/70 dark:bg-zinc-950/80">
    <div class="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
      <a href="#top" class="flex items-center gap-2.5 font-semibold text-zinc-900 dark:text-zinc-100">
        <svg viewBox="0 0 32 32" aria-hidden="true" class="size-7" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="1.5" y="4.5" width="29" height="23" rx="5" />
          <path d="M13 10H8v12h5M8 16h4.5M16 10v12h4.5a3 3 0 0 0 0-6H16m0 0h3.5a3 3 0 0 0 0-6H16" />
        </svg>
        <span>Enzo Bavigne</span>
      </a>

      <nav aria-label="Navigation principale" class="flex items-center gap-1">
        <ul class="hidden items-center gap-1 sm:flex">
          <li v-for="link in links" :key="link.href">
            <a :href="link.href"
              class="rounded-md px-3 py-2 text-sm text-zinc-600 transition-colors hover:text-zinc-900
                     dark:text-zinc-400 dark:hover:text-zinc-100">
              {{ link.label }}
            </a>
          </li>
        </ul>

        <button type="button" @click="toggleTheme"
          class="rounded-md p-2 text-zinc-600 transition-colors hover:bg-zinc-200/60 hover:text-zinc-900
                 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          :aria-label="isDark ? 'Passer en mode clair' : 'Passer en mode sombre'">
          <Icon :name="isDark ? 'sun' : 'moon'" size="size-[18px]" />
        </button>

        <button type="button" class="rounded-md p-2 text-zinc-600 sm:hidden dark:text-zinc-400"
          :aria-expanded="open" aria-controls="menu-mobile" aria-label="Menu" @click="open = !open">
          <Icon :name="open ? 'close' : 'menu'" size="size-5" />
        </button>
      </nav>
    </div>

    <ul v-show="open" id="menu-mobile"
      class="border-t border-zinc-200 px-6 py-3 sm:hidden dark:border-zinc-800">
      <li v-for="link in links" :key="link.href">
        <a :href="link.href" @click="open = false"
          class="block py-2 text-zinc-700 dark:text-zinc-300">{{ link.label }}</a>
      </li>
    </ul>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import Icon from './Icon.vue'

const links = [
  { href: '#projets', label: 'Projets' },
  { href: '#competences', label: 'Compétences' },
  { href: '#parcours', label: 'Parcours' },
  { href: '#contact', label: 'Contact' },
]

const open = ref(false)
const isDark = ref(document.documentElement.classList.contains('dark'))

function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}
</script>
