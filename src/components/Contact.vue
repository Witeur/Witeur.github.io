<template>
  <section id="contact" class="mx-auto max-w-5xl px-6 py-20">
    <SectionTitle>Contact</SectionTitle>

    <div class="grid gap-12 md:grid-cols-[1fr_1.4fr]">
      <div v-reveal>
        <p class="text-lg leading-relaxed">
          Une question, un stage ou un projet à proposer ? Écris-moi, je réponds rapidement.
        </p>
        <ul class="mt-6 space-y-3 text-sm">
          <li>
            <a :href="`mailto:${profile.email}`"
              class="inline-flex items-center gap-2.5 hover:text-zinc-900 dark:hover:text-zinc-100">
              <Icon name="mail" /> {{ profile.email }}
            </a>
          </li>
          <li>
            <a :href="profile.linkedin" target="_blank" rel="noopener"
              class="inline-flex items-center gap-2.5 hover:text-zinc-900 dark:hover:text-zinc-100">
              <Icon name="linkedin" /> LinkedIn
            </a>
          </li>
          <li>
            <a :href="profile.github" target="_blank" rel="noopener"
              class="inline-flex items-center gap-2.5 hover:text-zinc-900 dark:hover:text-zinc-100">
              <Icon name="github" /> GitHub
            </a>
          </li>
          <li>
            <a :href="profile.cv" target="_blank" rel="noopener"
              class="inline-flex items-center gap-2.5 hover:text-zinc-900 dark:hover:text-zinc-100">
              <Icon name="file" /> CV (PDF)
            </a>
          </li>
        </ul>
      </div>

      <form action="https://formsubmit.co/50d8c06973ec735f50236ccdf77b1483" method="POST" v-reveal="120"
        class="space-y-4 rounded-2xl border border-zinc-200 bg-white/70 p-6 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/60">
        <input type="hidden" name="_subject" value="Nouveau message depuis le portfolio" />
        <input type="hidden" name="_template" value="table" />
        <!-- Champ piège : invisible pour les visiteurs, FormSubmit ignore l'envoi s'il est rempli -->
        <input type="text" name="_honey" class="hidden" tabindex="-1" autocomplete="off" aria-hidden="true" />

        <div class="grid gap-4 sm:grid-cols-2">
          <label class="block">
            <span class="text-sm font-medium text-zinc-900 dark:text-zinc-100">Nom</span>
            <input type="text" name="name" required maxlength="100" autocomplete="name" :class="field" />
          </label>
          <label class="block">
            <span class="text-sm font-medium text-zinc-900 dark:text-zinc-100">E-mail</span>
            <input type="email" name="email" required maxlength="254" autocomplete="email" :class="field" />
          </label>
        </div>
        <label class="block">
          <span class="text-sm font-medium text-zinc-900 dark:text-zinc-100">Message</span>
          <textarea name="message" rows="5" required maxlength="3000" :class="[field, 'resize-y']"></textarea>
        </label>

        <button type="submit"
          class="group inline-flex items-center gap-2 rounded-lg bg-sun-500 px-4 py-2.5 text-sm font-semibold text-navy
                 transition hover:bg-sun-400">
          Envoyer <Icon name="arrow" class="transition group-hover:translate-x-0.5" />
        </button>

        <p class="text-xs text-zinc-500 dark:text-zinc-400">
          Ton nom, ton e-mail et ton message passent par le service externe FormSubmit, puis arrivent dans ma boîte mail.
          Ils me servent uniquement à te répondre.
        </p>
      </form>
    </div>
  </section>
</template>

<script setup>
import Icon from './Icon.vue'
import SectionTitle from './SectionTitle.vue'
import { profile } from '../data.js'

const field =
  'mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-xs ' +
  'focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 focus:outline-none ' +
  'dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100'
</script>
