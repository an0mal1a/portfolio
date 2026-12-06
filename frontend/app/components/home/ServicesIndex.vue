<script setup lang="ts">
import type { Component } from 'vue'
import { ChevronRight, Laptop, Printer3d, Smartphone } from '@lucide/vue'
import { DIGITAL_SERVICES, getServiceWork, getServices, type ServiceToolIcon } from '~/content/services'

/**
 * What I do, as an index rather than a shop window: every service built on a
 * screen is one row leading to its landing, and on a fine pointer the row under
 * it takes the light (the others dim) while a still of real work of that kind
 * lights up beside it. Below, the work done with the hands: repairs and 3D
 * printing, with the tools drawing themselves in once.
 */
const { t, locale } = useI18n()
const localePath = useLocalePath()
const cdn = useCdn()

const services = computed(() => getServices(locale.value))
const rows = computed(() => DIGITAL_SERVICES.map(id => ({ id, service: services.value[id], still: getServiceWork(id, locale.value)[0] })))
const workshop = computed(() => services.value['it-support'])
const ICONS: Record<ServiceToolIcon, Component> = { 'laptop': Laptop, 'smartphone': Smartphone, 'printer-3d': Printer3d }

// The icons are drawn stroke by stroke the first time the workshop comes into view.
const tools = ref<HTMLElement | null>(null)
onMounted(() => {
  const el = tools.value
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return
  el.querySelectorAll('.tool-icon :is(path, circle, rect, line, polyline, polygon, ellipse)').forEach(p => p.setAttribute('pathLength', '1'))
  el.dataset.draw = 'pending'
  const io = new IntersectionObserver(([e]) => {
    if (!e?.isIntersecting) return
    el.dataset.draw = 'in'
    io.disconnect()
  }, { threshold: 0.4 })
  io.observe(el)
  onBeforeUnmount(() => io.disconnect())
})
</script>

<template>
  <section id="servicios" class="services container-x" aria-labelledby="services-title">
    <div class="head">
      <h2 id="services-title" v-reveal class="h-section max-w-[14ch]">{{ t('home.services.title') }}</h2>
      <p v-reveal="1" class="lead max-w-[46ch]">{{ t('home.services.lead') }}</p>
    </div>

    <ul class="index">
      <li v-for="r in rows" :key="r.id">
        <NuxtLink :to="localePath(r.id)" class="row">
          <h3 class="name">{{ r.service.name }}</h3>
          <p class="pitch">{{ r.service.pitch }}</p>
          <p class="includes">
            <template v-for="(inc, i) in r.service.includes" :key="inc"><span class="inc">{{ inc }}</span>{{ i < r.service.includes.length - 1 ? ' · ' : '' }}</template>
          </p>
          <span v-if="r.still" class="still" aria-hidden="true">
            <img :src="cdn(`/media/${r.still.media}.jpg`)" alt="" width="1280" height="800" loading="lazy" decoding="async">
          </span>
          <ChevronRight class="go" aria-hidden="true" />
        </NuxtLink>
      </li>
    </ul>

    <div class="workshop">
      <div class="workshop-head">
        <h3 id="workshop-title" class="workshop-title">{{ t('home.services.workshop') }}</h3>
        <p class="workshop-lead">{{ t('home.services.workshopLead') }}</p>
      </div>
      <ul ref="tools" class="tools">
        <li v-for="(tool, i) in workshop.tools" :key="tool.icon" class="tool" :style="{ '--i': i }">
          <component :is="ICONS[tool.icon]" class="tool-icon" :stroke-width="1.5" aria-hidden="true" />
          <h4 class="tool-name">{{ tool.title }}</h4>
          <p class="tool-body">{{ tool.body }}</p>
        </li>
      </ul>
      <NuxtLink :to="localePath('it-support')" class="link-more more">
        {{ t('home.services.workshopMore') }} <ChevronRight aria-hidden="true" />
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.services { padding-top: var(--section); }
.head { display: grid; gap: 1.5rem var(--gutter); align-items: end; }
@media (min-width: 64rem) { .head { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }

/* The index: one hairline-ruled row per service. */
.index { margin-top: clamp(2.5rem, 5vw, 4.5rem); border-top: 1px solid var(--color-line); }
.index li { border-bottom: 1px solid var(--color-line); }
.row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-areas: "name go" "pitch pitch" "includes includes";
  gap: 0.625rem 1rem;
  padding: clamp(1.375rem, 2.4vw, 2.25rem) 0;
  color: inherit;
  text-decoration: none;
  transition: opacity 0.45s var(--ease-out-quart);
}
.name {
  grid-area: name;
  font-size: clamp(1.625rem, 1.1rem + 1.7vw, 2.625rem);
  font-weight: 720;
  line-height: 1.05;
  letter-spacing: -0.03em;
  transition: transform 0.7s var(--ease-out-expo);
}
.pitch { grid-area: pitch; max-width: 46ch; color: var(--color-ink-2); }
.includes { grid-area: includes; max-width: 52ch; font-size: 0.9375rem; color: var(--color-mute); }
.inc { white-space: nowrap; }
.go { grid-area: go; align-self: center; width: 1.5rem; height: 1.5rem; color: var(--color-ink-2); transition: transform 0.5s var(--ease-out-expo), color 0.3s var(--ease-out-quart); }
.still { display: none; }

@media (min-width: 64rem) {
  .row {
    grid-template-columns: minmax(0, 5fr) minmax(0, 5fr) 10rem 1.5rem;
    grid-template-areas: "name pitch still go" "name includes still go";
    column-gap: clamp(1.5rem, 3vw, 3rem);
    align-items: center;
  }
  .pitch { align-self: end; }
  .includes { align-self: start; }
  /* A still of real work of that kind, waiting in the dark until the row takes the light. */
  .still {
    grid-area: still;
    display: block;
    overflow: hidden;
    aspect-ratio: 16 / 10;
    border-radius: calc(var(--radius-screen) * 0.6);
    box-shadow: 0 1px 0 rgb(238 234 227 / 0.1) inset, 0 20px 40px -20px rgb(0 0 0 / 0.9);
    opacity: 0;
    filter: brightness(0.25);
    transform: translateY(0.5rem) scale(0.94);
    transition: opacity 0.35s var(--ease-out-quart), filter 0.8s var(--ease-out-quart), transform 0.8s var(--ease-out-expo);
  }
  .still img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 0; }
}

/* Fine pointers: the row under the pointer takes the light, the rest step back. */
@media (hover: hover) {
  .index:hover .row:not(:hover) { opacity: 0.5; }
  .row:hover .name { transform: translateX(0.5rem); }
  .row:hover .go { color: var(--color-ink); transform: translateX(0.25rem); }
  .row:hover .still { opacity: 1; filter: none; transform: none; }
}
.row:focus-visible .still { opacity: 1; filter: none; transform: none; }

/* The workshop: what gets fixed or made by hand. */
.workshop { margin-top: clamp(4.5rem, 9vw, 7.5rem); }
.workshop-head { display: grid; gap: 1rem var(--gutter); align-items: end; }
@media (min-width: 64rem) { .workshop-head { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }
.workshop-title { font-size: clamp(1.75rem, 1.2rem + 2vw, 3rem); font-weight: 720; line-height: 1.04; letter-spacing: -0.03em; text-wrap: balance; }
.workshop-lead { max-width: 46ch; color: var(--color-ink-2); }
.tools { margin-top: clamp(2rem, 4vw, 3rem); display: grid; gap: 0 var(--gutter); }
@media (min-width: 48rem) { .tools { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2.5rem clamp(1.5rem, 3vw, 2.5rem); } }
.tool {
  display: grid;
  grid-template-columns: 2.5rem minmax(0, 1fr);
  grid-template-areas: "icon name" "icon body";
  gap: 0.375rem 1rem;
  padding: 1.5rem 0;
  border-top: 1px solid var(--color-line);
  align-content: start;
}
@media (min-width: 48rem) {
  .tool { grid-template-columns: minmax(0, 1fr); grid-template-areas: "icon" "name" "body"; gap: 0; padding: 1.75rem 0 0; }
}
.tool-icon { grid-area: icon; width: 2rem; height: 2rem; color: var(--color-ink); }
@media (min-width: 48rem) { .tool-icon { width: 2.5rem; height: 2.5rem; margin-bottom: 1.5rem; } }
.tool-name { grid-area: name; font-size: clamp(1.1875rem, 1rem + 0.5vw, 1.4375rem); font-weight: 700; line-height: 1.25; letter-spacing: -0.015em; }
.tool-body { grid-area: body; max-width: 40ch; color: var(--color-ink-2); }
@media (min-width: 48rem) { .tool-body { margin-top: 0.5rem; } }
.more { margin-top: clamp(1.5rem, 3vw, 2.25rem); }

/* Drawn in once, like a sketch on the bench. */
.tools[data-draw] .tool-icon :deep(:is(path, circle, rect, line, polyline, polygon, ellipse)) { stroke-dasharray: 1; }
.tools[data-draw="pending"] .tool-icon :deep(:is(path, circle, rect, line, polyline, polygon, ellipse)) { stroke-dashoffset: 1; }
.tools[data-draw="in"] .tool-icon :deep(:is(path, circle, rect, line, polyline, polygon, ellipse)) {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 1.6s var(--ease-out-expo) calc(var(--i) * 160ms + 100ms);
}

@media (prefers-reduced-motion: reduce) {
  .row, .name, .go, .still { transition: none; }
  .row:hover .name, .row:hover .go { transform: none; }
}
</style>
