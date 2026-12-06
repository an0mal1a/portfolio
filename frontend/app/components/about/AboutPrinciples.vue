<script setup lang="ts">
import type { Component } from 'vue'
import { FilePen, Handshake, MonitorCheck, ShieldCheck } from '@lucide/vue'
import type { TagTone } from '~/utils/sheet'

/**
 * How I work, as four cells of the sheet: each principle with its icon, its tag,
 * what it means and what it looks like in practice, in facts the site can back.
 */
const { t, tm, rt } = useI18n()

const ICONS: Component[] = [Handshake, MonitorCheck, ShieldCheck, FilePen]
const TONES: TagTone[] = ['paper', 'ultra', 'oxide', 'line']
const principles = computed(() => (tm('about.principles') as { tag: string, title: string, body: string, practice: string[] }[]).map((p, i) => ({
  tag: rt(p.tag),
  title: rt(p.title),
  body: rt(p.body),
  spec: [{ k: t('about.practice'), v: p.practice.map(x => rt(x)) }],
  icon: ICONS[i] ?? Handshake,
  tone: TONES[i] ?? 'line',
})))
</script>

<template>
  <section class="principles container-x" aria-labelledby="principles-title">
    <h2 id="principles-title" v-reveal class="h-sub max-w-[16ch]">{{ t('about.principlesTitle') }}</h2>
    <ul class="sheet crop-marks">
      <li v-for="p in principles" :key="p.tag" class="cell">
        <SheetReg :tag="p.tag" :tone="p.tone" />
        <div class="core">
          <component :is="p.icon" class="icon" :stroke-width="1" aria-hidden="true" />
          <div>
            <h3 class="title">{{ p.title }}</h3>
            <p class="body">{{ p.body }}</p>
          </div>
        </div>
        <SheetSpec :rows="p.spec" class="spec" />
      </li>
    </ul>
  </section>
</template>

<style scoped>
.principles { padding-top: var(--section); }
.sheet { margin-top: clamp(2.5rem, 5vw, 3.5rem); display: grid; border-block: 1px solid var(--color-line-strong); }
.cell { display: grid; align-content: start; padding: clamp(1.75rem, 3vw, 2.5rem) 0; }
.cell + .cell { border-top: 1px solid var(--color-line); }
@media (min-width: 56rem) {
  .sheet { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .cell { padding: 2.5rem clamp(1.75rem, 3vw, 3rem); }
  .cell:nth-child(odd) { padding-left: 0; border-right: 1px solid var(--color-line); }
  .cell:nth-child(even) { padding-right: 0; }
  .cell:nth-child(2) { border-top: 0; }
}
/* The icon hangs beside the principle, like a mark in the margin. */
.core { display: grid; grid-template-columns: 3.5rem minmax(0, 1fr); gap: 1.25rem; margin-top: 1.75rem; }
.icon { width: 3.5rem; height: 3.5rem; color: var(--color-ink); }
.title { font-size: clamp(1.3125rem, 1.05rem + 0.8vw, 1.75rem); font-weight: 720; line-height: 1.15; letter-spacing: -0.022em; text-wrap: balance; }
.body { margin-top: 0.625rem; max-width: 46ch; color: var(--color-ink-2); }
.spec { margin-top: 1.75rem; }
@media (max-width: 30rem) {
  .core { grid-template-columns: minmax(0, 1fr); gap: 1rem; }
  .icon { width: 3rem; height: 3rem; }
}
</style>
