<script setup lang="ts">
import type { Component } from 'vue'
import { FilePen, Handshake, MonitorCheck, ShieldCheck } from '@lucide/vue'

/**
 * How I work: four principles in the open, two to a row, each with its icon,
 * what it means and, in one quiet line, what it looks like in practice (facts
 * the site can back).
 */
const { t, tm, rt } = useI18n()

const ICONS: Component[] = [Handshake, MonitorCheck, ShieldCheck, FilePen]
const principles = computed(() => (tm('about.principles') as { title: string, body: string, practice: string[] }[]).map((p, i) => ({
  title: rt(p.title),
  body: rt(p.body),
  practice: p.practice.map(x => rt(x)),
  icon: ICONS[i] ?? Handshake,
})))
</script>

<template>
  <section class="principles container-x" aria-labelledby="principles-title">
    <h2 id="principles-title" v-reveal class="h-sub max-w-[16ch]">{{ t('about.principlesTitle') }}</h2>
    <ul class="list">
      <li v-for="p in principles" :key="p.title" class="item">
        <component :is="p.icon" class="icon" :stroke-width="1.5" aria-hidden="true" />
        <h3 class="title">{{ p.title }}</h3>
        <p class="body">{{ p.body }}</p>
        <p class="practice">
          <span class="sr-only">{{ t('about.practice') }}: </span>
          <template v-for="(x, i) in p.practice" :key="x">{{ x }}<span v-if="i < p.practice.length - 1" class="sep" aria-hidden="true"> · </span><span v-if="i < p.practice.length - 1" class="sr-only">, </span></template>
        </p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.principles { padding-top: var(--section); }
.list { display: grid; gap: clamp(2.75rem, 5vw, 4rem) clamp(2rem, 6vw, 5.5rem); margin-top: clamp(2.5rem, 5vw, 3.5rem); }
@media (min-width: 48rem) { .list { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.item { display: grid; align-content: start; }
.icon { width: 2.5rem; height: 2.5rem; color: var(--color-ink); }
.title { margin-top: 1.25rem; font-size: clamp(1.3125rem, 1.05rem + 0.8vw, 1.75rem); font-weight: 720; line-height: 1.15; letter-spacing: -0.024em; text-wrap: balance; }
.body { margin-top: 0.625rem; max-width: 44ch; color: var(--color-ink-2); }
.practice { margin-top: 1rem; max-width: 50ch; font-size: 0.9375rem; line-height: 1.5; color: var(--color-mute); }
.sep { color: var(--color-faint); }
</style>
