<script setup lang="ts">
import type { Component } from 'vue'
import { Bot, ChevronRight, Container, Database, PanelsTopLeft, Radar, Server } from '@lucide/vue'
import { TOOL_GROUPS, type ToolGroupIcon, type ToolItem } from '~/content/tools'

/**
 * The tools, grouped as cells of the sheet: each group with its icon, each tool
 * with where it is used when that can be pointed at, and a live dot on the ones
 * that run this very site.
 */
const { t, locale } = useI18n()
const lang = computed(() => (locale.value === 'en' ? 'en' as const : 'es' as const))

const ICONS: Record<ToolGroupIcon, Component> = { interface: PanelsTopLeft, server: Server, data: Database, ai: Bot, infra: Container, security: Radar }
const nameOf = (i: ToolItem) => (typeof i.name === 'string' ? i.name : i.name[lang.value])
</script>

<template>
  <section class="tools container-x" aria-labelledby="stack-title">
    <div class="head">
      <h2 id="stack-title" v-reveal class="h-sub">{{ t('about.stack.title') }}</h2>
      <p v-reveal="1" class="lead-sm max-w-[46ch]">{{ t('about.stack.lead') }}</p>
    </div>

    <ul class="sheet crop-marks">
      <li v-for="g in TOOL_GROUPS" :key="g.icon" class="group">
        <SheetReg :tag="g.name[lang]" tone="line" :meta="String(g.items.length).padStart(2, '0')" />
        <component :is="ICONS[g.icon]" class="icon" :stroke-width="1" aria-hidden="true" />
        <ul class="items">
          <li v-for="i in g.items" :key="nameOf(i)" class="item">
            <span class="name">
              {{ nameOf(i) }}
              <span v-if="i.here" class="here"><i aria-hidden="true" /><span class="sr-only">{{ t('about.stack.here') }}</span></span>
            </span>
            <span v-if="i.note" class="note">{{ i.note[lang] }}</span>
          </li>
        </ul>
      </li>
    </ul>

    <div class="foot">
      <p class="legend"><i aria-hidden="true" />{{ t('about.stack.here') }}</p>
      <NuxtLinkLocale to="lab" class="link-more">{{ t('wall.lab') }} <ChevronRight aria-hidden="true" /></NuxtLinkLocale>
    </div>
  </section>
</template>

<style scoped>
.tools { padding-top: var(--section); }
.head { display: grid; gap: 1.25rem var(--gutter); align-items: end; }
@media (min-width: 64rem) { .head { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }
.lead-sm { color: var(--color-ink-2); font-size: clamp(1.0625rem, 0.95rem + 0.5vw, 1.3125rem); line-height: 1.5; }

.sheet { margin-top: clamp(2.5rem, 5vw, 3.5rem); display: grid; border-block: 1px solid var(--color-line-strong); }
.group { display: grid; align-content: start; padding: 2rem 0; }
.group + .group { border-top: 1px solid var(--color-line); }
@media (min-width: 48rem) and (max-width: 63.999rem) {
  .sheet { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .group:nth-child(odd) { padding-right: 1.5rem; border-right: 1px solid var(--color-line); }
  .group:nth-child(even) { padding-left: 1.5rem; }
  .group:nth-child(2) { border-top: 0; }
}
@media (min-width: 64rem) {
  .sheet { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .group { padding: 2.25rem clamp(1.5rem, 2.5vw, 2.25rem); }
  .group:nth-child(3n + 1) { padding-left: 0; }
  .group:nth-child(3n) { padding-right: 0; }
  .group + .group { border-top: 0; }
  .group:not(:nth-child(3n + 1)) { border-left: 1px solid var(--color-line); }
  .group:nth-child(n + 4) { border-top: 1px solid var(--color-line); }
}
.icon { width: 3rem; height: 3rem; margin-top: 1.5rem; color: var(--color-ink); }
.items { margin-top: 1.25rem; border-top: 1px solid var(--color-line); }
.item { display: grid; gap: 0.1875rem; padding: 0.8125rem 0; border-bottom: 1px solid var(--color-line); }
.name { display: inline-flex; align-items: center; gap: 0.5rem; font-size: 1.0625rem; font-weight: 650; letter-spacing: -0.01em; color: var(--color-ink); }
.note { font-size: 0.875rem; line-height: 1.45; color: var(--color-mute); }
/* Live dot: this tool runs the page being read. */
.here i, .legend i { display: inline-block; width: 0.375rem; height: 0.375rem; border-radius: 999px; background: var(--color-tally); }
.foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem 2rem; margin-top: 1.5rem; }
.legend { display: inline-flex; align-items: center; gap: 0.625rem; font-size: 0.875rem; color: var(--color-mute); }
</style>
