<script setup lang="ts">
import { ChevronRight } from '@lucide/vue'
import { DIGITAL_SERVICES, SERVICE_SHOTS, getServices } from '~/content/services'

/**
 * What I do, as a bento of tiles: Web and IA wide, Software and CRM side by side.
 * Each tile is its service's link, with the still of a real product of that kind
 * rising from its bottom edge (the recording plays while a fine pointer rests on
 * the tile). Below, the work done with the hands: repairs and 3D printing, and how
 * a repair goes, step by step.
 */
const { t, locale } = useI18n()
const localePath = useLocalePath()

const services = computed(() => getServices(locale.value))
const tiles = computed(() => DIGITAL_SERVICES.map((id, i) => ({
  id,
  service: services.value[id],
  media: SERVICE_SHOTS[id],
  // Web opens the bento and IA closes it, both wide; IA mirrors Web.
  shape: i === 0 ? 'wide' : i === DIGITAL_SERVICES.length - 1 ? 'wide flip' : 'half',
})))
const workshop = computed(() => services.value['it-support'])
</script>

<template>
  <section id="servicios" class="services container-x" aria-labelledby="services-title">
    <header class="head">
      <h2 id="services-title" v-reveal class="h-section max-w-[14ch]">{{ t('home.services.title') }}</h2>
      <p v-reveal="1" class="lead max-w-[46ch]">{{ t('home.services.lead') }}</p>
    </header>

    <ul class="bento">
      <li v-for="s in tiles" :key="s.id" class="tile svc" :class="s.shape" data-window-host>
        <div class="svc-text">
          <h3 class="svc-name">
            <NuxtLink :to="localePath(s.id)" class="svc-link">{{ s.service.name }}</NuxtLink>
          </h3>
          <p class="svc-pitch">{{ s.service.pitch }}</p>
          <span class="link-more see" aria-hidden="true">{{ t('home.services.see') }} <ChevronRight /></span>
        </div>
        <WorkShot :media="s.media" class="svc-shot" />
      </li>
    </ul>

    <div class="workshop">
      <header class="workshop-head">
        <h3 id="workshop-title" v-reveal class="h-sub">{{ t('home.services.workshop') }}</h3>
        <p v-reveal="1" class="workshop-lead">{{ t('home.services.workshopLead') }}</p>
      </header>

      <ul class="trades">
        <li v-for="tool in workshop.tools" :key="tool.icon" class="trade">
          <span class="trade-icon"><ToolIcon :icon="tool.icon" /></span>
          <h4 class="trade-name">{{ tool.title }}</h4>
          <p class="trade-body">{{ tool.body }}</p>
        </li>
      </ul>

      <div class="tile process">
        <h4 class="process-title">{{ t('home.services.steps') }}</h4>
        <ol class="steps">
          <li v-for="(step, i) in workshop.steps" :key="step.title" class="step">
            <span class="step-n tabular" aria-hidden="true">{{ i + 1 }}</span>
            <span class="step-title">{{ step.title }}</span>
            <span class="step-body">{{ step.body }}</span>
          </li>
        </ol>
      </div>

      <NuxtLink :to="localePath('it-support')" class="link-more more">
        {{ t('home.services.workshopMore') }} <ChevronRight aria-hidden="true" />
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.services { padding-top: var(--section); }
.head { display: grid; gap: 1.25rem; }

/* The bento: one column on phones, two from 48rem, the wide tiles across both. */
.bento { display: grid; gap: clamp(0.875rem, 1.6vw, 1.25rem); margin-top: clamp(2.5rem, 5vw, 3.75rem); }
@media (min-width: 48rem) {
  .bento { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .svc.wide { grid-column: 1 / -1; }
}

.svc {
  --pad: clamp(1.75rem, 3.2vw, 2.75rem);
  position: relative;
  display: grid;
  grid-template-rows: auto 1fr;
  overflow: hidden;
  transition: background-color 0.3s var(--ease-out-quart);
}
.svc:hover { background: var(--color-tile-2); }
.svc-text { display: grid; align-content: start; justify-items: start; padding: var(--pad) var(--pad) 0; }
.svc-name { font-size: clamp(1.625rem, 1.2rem + 1.2vw, 2.25rem); font-weight: 720; line-height: 1.06; letter-spacing: -0.028em; }
/* The whole tile answers the press; its name is the link. */
.svc-link { color: inherit; text-decoration: none; outline: none; }
.svc-link::after { content: ""; position: absolute; inset: 0; z-index: 1; border-radius: inherit; }
.svc:has(.svc-link:focus-visible) { outline: 2px solid var(--color-ink); outline-offset: 4px; }
.svc-pitch { margin-top: 0.75rem; max-width: 40ch; color: var(--color-ink-2); }
.see { margin-top: 1.25rem; }
.see svg { transition: transform 0.3s var(--ease-out-expo); }
.svc:hover .see svg { transform: translateX(3px); }

/* The product rises from the tile's bottom edge, its top corners rounded. */
.svc-shot {
  align-self: end;
  margin: clamp(1.75rem, 3vw, 2.5rem) var(--pad) 0;
  border-radius: 0.75rem 0.75rem 0 0;
  box-shadow: 0 0 0 1px rgb(238 234 227 / 0.06), 0 -20px 50px -30px rgb(0 0 0 / 0.8);
  transition: transform 0.7s var(--ease-out-expo);
}
.svc:hover .svc-shot { transform: translateY(-0.375rem); }

/* Wide tiles: the words beside the product, which runs off the tile's corner. */
@media (min-width: 64rem) {
  .svc.wide { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); grid-template-rows: none; min-height: 26rem; }
  .svc.wide .svc-text { align-content: center; padding: var(--pad) 0 var(--pad) var(--pad); }
  .svc.wide .svc-shot { margin: clamp(3rem, 5vw, 4.5rem) 0 0 clamp(2rem, 4vw, 3.5rem); border-radius: 0.75rem 0 0 0; }
  .svc.wide.flip { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); }
  .svc.wide.flip .svc-text { order: 2; padding: var(--pad) var(--pad) var(--pad) 0; }
  .svc.wide.flip .svc-shot { margin: clamp(3rem, 5vw, 4.5rem) clamp(2rem, 4vw, 3.5rem) 0 0; border-radius: 0 0.75rem 0 0; }
  .svc.wide .svc-name { font-size: clamp(2rem, 1.2rem + 1.4vw, 2.75rem); }
}

/* The work done with the hands. */
.workshop { margin-top: clamp(5rem, 10vw, 8rem); }
.workshop-head { display: grid; gap: 1rem; }
.workshop-lead { max-width: 46ch; color: var(--color-ink-2); font-size: clamp(1.0625rem, 0.95rem + 0.5vw, 1.3125rem); line-height: 1.5; }

.trades { display: grid; gap: 2.25rem clamp(1.5rem, 4vw, 3.5rem); margin-top: clamp(2.5rem, 5vw, 3.5rem); }
@media (min-width: 48rem) { .trades { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.trade { display: grid; align-content: start; }
.trade-icon { display: grid; place-items: center; width: 3.5rem; height: 3.5rem; border-radius: 1rem; background: var(--color-tile); color: var(--color-ink); }
.trade-icon :deep(svg) { width: 1.75rem; height: 1.75rem; }
.trade-name { margin-top: 1.25rem; font-size: clamp(1.25rem, 1.05rem + 0.5vw, 1.5rem); font-weight: 700; line-height: 1.2; letter-spacing: -0.02em; }
.trade-body { margin-top: 0.5rem; max-width: 36ch; color: var(--color-ink-2); }

/* How a repair goes: one tile, four numbered steps. */
.process { margin-top: clamp(2.5rem, 5vw, 3.5rem); padding: clamp(1.75rem, 3.2vw, 2.75rem); }
.process-title { font-size: 1.0625rem; font-weight: 700; letter-spacing: -0.01em; }
.steps { display: grid; gap: 1.5rem clamp(1.25rem, 3vw, 2.5rem); margin-top: 1.5rem; }
@media (min-width: 40rem) { .steps { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 64rem) { .steps { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
.step { display: grid; grid-template-columns: 2rem minmax(0, 1fr); gap: 0.25rem 0.875rem; align-content: start; }
.step-n { grid-row: span 2; display: grid; place-items: center; width: 2rem; height: 2rem; border-radius: 999px; background: var(--color-tile-2); font-size: 0.875rem; font-weight: 700; color: var(--color-ink); }
.step-title { align-self: center; min-height: 2rem; display: flex; align-items: center; font-weight: 700; line-height: 1.25; }
.step-body { font-size: 0.9375rem; line-height: 1.5; color: var(--color-mute); }
.more { margin-top: clamp(1.75rem, 3vw, 2.25rem); }

@media (prefers-reduced-motion: reduce) {
  .svc, .svc-shot, .see svg { transition: none; }
  .svc:hover .svc-shot { transform: none; }
}
</style>
