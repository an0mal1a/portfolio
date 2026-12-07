<script setup lang="ts">
import type { Component } from 'vue'
import { Bot, ChevronRight, Container, Database, PanelsTopLeft, Radar, Server } from '@lucide/vue'
import { TOOL_GROUPS, type ToolGroupIcon, type ToolItem } from '~/content/tools'

/**
 * The tools as inset grouped lists, as in iOS Settings: each group named above
 * its rounded list, each tool a row with where it is used when that can be pointed
 * at, and a live dot on the ones that run this very site.
 */
const { t, locale } = useI18n()
const lang = computed(() => (locale.value === 'en' ? 'en' as const : 'es' as const))

const ICONS: Record<ToolGroupIcon, Component> = { interface: PanelsTopLeft, server: Server, data: Database, ai: Bot, infra: Container, security: Radar }
const nameOf = (i: ToolItem) => (typeof i.name === 'string' ? i.name : i.name[lang.value])
</script>

<template>
  <section class="tools container-x" aria-labelledby="stack-title">
    <header class="head">
      <h2 id="stack-title" v-reveal class="h-sub">{{ t('about.stack.title') }}</h2>
      <p v-reveal="1" class="lead-sm max-w-[46ch]">{{ t('about.stack.lead') }}</p>
    </header>

    <div class="groups">
      <section v-for="g in TOOL_GROUPS" :key="g.icon" class="group" :aria-labelledby="`tools-${g.icon}`">
        <h3 :id="`tools-${g.icon}`" class="group-name">
          <component :is="ICONS[g.icon]" class="group-icon" :stroke-width="1.75" aria-hidden="true" />
          {{ g.name[lang] }}
        </h3>
        <ul class="group-list rows">
          <li v-for="i in g.items" :key="nameOf(i)" class="row">
            <span class="row-text">
              <span class="name">{{ nameOf(i) }}</span>
              <span v-if="i.note" class="note">{{ i.note[lang] }}</span>
            </span>
            <span v-if="i.here" class="here"><i aria-hidden="true" /><span class="sr-only">{{ t('about.stack.here') }}</span></span>
          </li>
        </ul>
      </section>
    </div>

    <div class="foot">
      <p class="legend"><i aria-hidden="true" />{{ t('about.stack.here') }}</p>
      <NuxtLinkLocale to="lab" class="link-more">{{ t('wall.lab') }} <ChevronRight aria-hidden="true" /></NuxtLinkLocale>
    </div>
  </section>
</template>

<style scoped>
.tools { padding-top: var(--section); }
.head { display: grid; gap: 1.25rem; }
.lead-sm { color: var(--color-ink-2); font-size: clamp(1.0625rem, 0.95rem + 0.5vw, 1.3125rem); line-height: 1.5; }

.groups { display: grid; gap: 2rem clamp(1rem, 2vw, 1.5rem); align-items: start; margin-top: clamp(2.5rem, 5vw, 3.5rem); }
@media (min-width: 40rem) { .groups { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 64rem) { .groups { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

/* The group's name above its list, as a grouped table's header. */
.group-name { display: flex; align-items: center; gap: 0.5rem; padding: 0 1.125rem 0.625rem; font-size: 0.9375rem; font-weight: 600; letter-spacing: -0.005em; line-height: 1.3; color: var(--color-mute); }
.group-icon { width: 1.125rem; height: 1.125rem; }

/* Rows split by hairlines inset from the text, never touching the left edge. */
.row { position: relative; display: flex; align-items: center; gap: 1rem; min-height: 3.25rem; padding: 0.75rem 1.125rem; }
.row + .row::before { content: ""; position: absolute; top: 0; left: 1.125rem; right: 0; border-top: 1px solid var(--color-line); }
.row-text { display: grid; gap: 0.125rem; min-width: 0; }
.name { font-size: 1.0625rem; font-weight: 600; letter-spacing: -0.01em; color: var(--color-ink); }
.note { font-size: 0.875rem; line-height: 1.4; color: var(--color-mute); }
/* Live dot: this tool runs the page being read. */
.here { margin-left: auto; flex: none; }
.here i, .legend i { display: inline-block; width: 0.4375rem; height: 0.4375rem; border-radius: 999px; background: var(--color-tally); }
.foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem 2rem; margin-top: 1.75rem; }
.legend { display: inline-flex; align-items: center; gap: 0.625rem; font-size: 0.875rem; color: var(--color-mute); }
</style>
