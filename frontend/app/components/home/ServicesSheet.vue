<script setup lang="ts">
import type { Component } from 'vue'
import { Check, ChevronRight, Laptop, MessageCircle, Printer3d, ScanSearch, Smartphone, Wrench } from '@lucide/vue'
import { DIGITAL_SERVICES, getServiceSheet, getServices, type ServiceToolIcon } from '~/content/services'

/**
 * What I do, as a spec sheet from the brandboard. Every service built on a screen
 * is a cell: its tag in a brand colour, the window of a real product of that kind
 * (the recording plays while a fine pointer rests on the cell), and its spec rows.
 * Below, the bench: repairs and 3D printing, their icons drawn in once, and how a
 * repair goes. The sheet closes with the brandboard's sign-off.
 */
const { t, locale } = useI18n()
const localePath = useLocalePath()

const services = computed(() => getServices(locale.value))
const cells = computed(() => DIGITAL_SERVICES.map(id => ({ id, service: services.value[id], sheet: getServiceSheet(id, locale.value) })))
const workshop = computed(() => services.value['it-support'])
const ICONS: Record<ServiceToolIcon, Component> = { 'laptop': Laptop, 'smartphone': Smartphone, 'printer-3d': Printer3d }
const STEP_ICONS: Component[] = [MessageCircle, ScanSearch, Wrench, Check]

// The bench's icons are drawn stroke by stroke the first time it comes into view.
const bench = ref<HTMLElement | null>(null)
onMounted(() => {
  const el = bench.value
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

    <ul class="sheet crop-marks">
      <li v-for="c in cells" :key="c.id" class="cell" data-window-host>
        <SheetReg :tag="c.sheet.tag" :tone="c.sheet.tone" :meta="c.sheet.note" />
        <h3 class="name">
          <NuxtLink :to="localePath(c.id)" class="cell-link">{{ c.service.name }}</NuxtLink>
        </h3>
        <p class="pitch">{{ c.service.pitch }}</p>
        <SheetWindow class="window" v-bind="c.sheet.window" />
        <SheetSpec :rows="c.sheet.spec" />
        <span class="see link-more" aria-hidden="true">{{ t('home.services.see') }} <ChevronRight /></span>
      </li>
    </ul>

    <div class="workshop">
      <div class="workshop-head">
        <h3 id="workshop-title" class="h-sub">{{ t('home.services.workshop') }}</h3>
        <p class="workshop-lead">{{ t('home.services.workshopLead') }}</p>
      </div>
      <ul ref="bench" class="bench">
        <li v-for="(tool, i) in workshop.tools" :key="tool.icon" class="tool" :style="{ '--i': i }">
          <SheetReg :tag="tool.tag" tone="line" />
          <component :is="ICONS[tool.icon]" class="tool-icon" :stroke-width="1" aria-hidden="true" />
          <h4 class="tool-name">{{ tool.title }}</h4>
          <p class="tool-body">{{ tool.body }}</p>
          <SheetSpec :rows="tool.spec" class="tool-spec" />
        </li>
      </ul>
      <ol class="flow" :aria-label="t('home.services.steps')">
        <li v-for="(step, i) in workshop.steps" :key="step.title" class="step">
          <component :is="STEP_ICONS[i]" class="step-icon" aria-hidden="true" />
          <span class="step-title">{{ step.title }}</span>
          <span class="step-body">{{ step.body }}</span>
        </li>
      </ol>
      <NuxtLink :to="localePath('it-support')" class="link-more more">
        {{ t('home.services.workshopMore') }} <ChevronRight aria-hidden="true" />
      </NuxtLink>
    </div>

    <SheetColophon class="colophon" />
  </section>
</template>

<style scoped>
.services { padding-top: var(--section); }
.head { display: grid; gap: 1.5rem var(--gutter); align-items: end; }
@media (min-width: 64rem) { .head { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }

/* The sheet: strong rules top and bottom, hairlines between the cells. */
.sheet {
  margin-top: clamp(3rem, 6vw, 5rem);
  display: grid;
  border-block: 1px solid var(--color-line-strong);
}
.cell {
  position: relative;
  display: grid;
  align-content: start;
  padding: clamp(1.75rem, 3vw, 2.75rem) 0;
}
.cell + .cell { border-top: 1px solid var(--color-line); }
@media (min-width: 64rem) {
  .sheet { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .cell { padding: 2.75rem clamp(1.75rem, 3vw, 3rem); }
  .cell:nth-child(odd) { padding-left: 0; border-right: 1px solid var(--color-line); }
  .cell:nth-child(even) { padding-right: 0; }
  .cell:nth-child(2) { border-top: 0; }
}
.name {
  margin-top: 1.25rem;
  font-size: clamp(1.75rem, 1.2rem + 1.6vw, 2.625rem);
  font-weight: 740;
  line-height: 1.02;
  letter-spacing: -0.03em;
}
/* The whole cell answers the press; its name is the link. */
.cell-link { color: inherit; text-decoration: none; outline: none; }
.cell-link::after { content: ""; position: absolute; inset: 0; z-index: 1; }
.cell:has(.cell-link:focus-visible) { outline: 2px solid var(--color-ink); outline-offset: -2px; border-radius: 4px; }
.pitch { margin-top: 0.75rem; max-width: 44ch; color: var(--color-ink-2); }
.window { margin: 1.75rem 0; }
.see { margin-top: 1.5rem; }
.see svg { transition: transform 0.3s var(--ease-out-expo); }
.cell:hover .see svg { transform: translateX(3px); }
.cell :deep(.reg .rule) { transition: background-color 0.4s var(--ease-out-quart); }
.cell:hover :deep(.reg .rule) { background: var(--color-ink-2); }

/* The bench: what gets fixed or made by hand. */
.workshop { margin-top: clamp(5rem, 10vw, 8rem); }
.workshop-head { display: grid; gap: 1rem var(--gutter); align-items: end; }
@media (min-width: 64rem) { .workshop-head { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }
.workshop-lead { max-width: 46ch; color: var(--color-ink-2); font-size: clamp(1.0625rem, 0.95rem + 0.5vw, 1.3125rem); line-height: 1.5; }
.bench { margin-top: clamp(2.5rem, 5vw, 3.5rem); display: grid; border-top: 1px solid var(--color-line-strong); }
.tool { display: grid; align-content: start; padding: 2rem 0; }
.tool + .tool { border-top: 1px solid var(--color-line); }
@media (min-width: 56rem) {
  .bench { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .tool { padding: 2.25rem clamp(1.5rem, 2.5vw, 2.25rem); }
  .tool:first-child { padding-left: 0; }
  .tool:last-child { padding-right: 0; }
  .tool + .tool { border-top: 0; border-left: 1px solid var(--color-line); }
}
.tool-icon { width: 4rem; height: 4rem; margin-top: 1.75rem; color: var(--color-ink); }
.tool-name { margin-top: 1.25rem; font-size: clamp(1.25rem, 1rem + 0.6vw, 1.5rem); font-weight: 720; line-height: 1.2; letter-spacing: -0.02em; }
.tool-body { margin-top: 0.5rem; max-width: 40ch; font-size: 0.9375rem; color: var(--color-ink-2); }
.tool-spec { margin-top: 1.5rem; }

/* How a repair goes: four raised stops in a row, each pointing to the next. */
.flow { margin-top: clamp(2rem, 4vw, 3rem); display: grid; gap: 0.5rem; }
.step {
  display: grid;
  grid-template-columns: 1.25rem minmax(0, 1fr);
  gap: 0.25rem 0.875rem;
  padding: 1rem 1.125rem;
  background: var(--color-raise);
  box-shadow: 0 1px 0 rgb(238 234 227 / 0.06) inset;
}
.step-icon { grid-row: span 2; width: 1.25rem; height: 1.25rem; margin-top: 0.0625rem; color: var(--color-ink); }
.step-title { font-weight: 700; font-size: 0.9375rem; line-height: 1.3; }
.step-body { font-size: 0.8125rem; line-height: 1.4; color: var(--color-mute); }
@media (min-width: 64rem) {
  .flow { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0; }
  .step { padding: 1.125rem 1.75rem 1.125rem 2.25rem; clip-path: polygon(0 0, calc(100% - 0.875rem) 0, 100% 50%, calc(100% - 0.875rem) 100%, 0 100%, 0.875rem 50%); }
  .step:first-child { padding-left: 1.25rem; clip-path: polygon(0 0, calc(100% - 0.875rem) 0, 100% 50%, calc(100% - 0.875rem) 100%, 0 100%); }
  .step + .step { margin-left: -0.375rem; }
}
.more { margin-top: clamp(1.75rem, 3vw, 2.25rem); }
.colophon { margin-top: clamp(4rem, 8vw, 6rem); }

/* Drawn in once, like a sketch on the bench. */
.bench[data-draw] .tool-icon :deep(:is(path, circle, rect, line, polyline, polygon, ellipse)) { stroke-dasharray: 1; }
.bench[data-draw="pending"] .tool-icon :deep(:is(path, circle, rect, line, polyline, polygon, ellipse)) { stroke-dashoffset: 1; }
.bench[data-draw="in"] .tool-icon :deep(:is(path, circle, rect, line, polyline, polygon, ellipse)) {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 1.6s var(--ease-out-expo) calc(var(--i) * 160ms + 100ms);
}

@media (prefers-reduced-motion: reduce) {
  .see svg, .cell :deep(.reg .rule) { transition: none; }
}
</style>
