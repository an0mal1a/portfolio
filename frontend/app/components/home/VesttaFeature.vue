<script setup lang="ts">
import { ChevronRight } from '@lucide/vue'
import type { SpecRow } from '~/utils/sheet'

/**
 * The flagship as a product sheet. The real tour of the CRM plays in a browser
 * window beside its spec rows; below, the tour's chapters are cells of the sheet.
 * The recording walks through them in order (each cell's rule fills as its
 * stretch plays, then the next one takes over), and pressing a cell jumps there.
 *
 * Without JavaScript the chapters read as a list and the poster stays; with
 * reduced motion the recording waits on its poster with its own controls.
 */
const { t, tm, rt } = useI18n()
const localePath = useLocalePath()

/** Where each chapter plays in `vestta-tour` (seconds). Re-check them if the recording changes. */
const STRETCH: Record<string, [number, number]> = {
  capture: [0, 9],
  matching: [10.2, 14.6],
  whatsapp: [14.8, 20.6],
  teams: [43.6, 50.7],
}
const chapters = computed(() => (tm('home.vestta.facts') as { id: string, t: string, d: string }[]).map(f => ({ id: rt(f.id), t: rt(f.t), d: rt(f.d) })))
const spec = computed<SpecRow[]>(() => (tm('home.vestta.sheet.spec') as { k: string, v: string[] }[]).map(r => ({ k: rt(r.k), v: r.v.map(x => rt(x)) })))

const stretch = (i: number) => STRETCH[chapters.value[i]?.id ?? ''] ?? [0, 0]
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

const active = ref(0)
const list = ref<HTMLElement | null>(null)
const player = ref<{ el: HTMLVideoElement | null, reduced: boolean } | null>(null)

function seek(i: number) {
  const v = player.value?.el
  if (!v) return
  const go = () => { v.currentTime = stretch(i)[0] }
  if (v.readyState >= 1) go()
  else v.addEventListener('loadedmetadata', go, { once: true })
}

function choose(i: number) {
  active.value = i
  seek(i)
  const v = player.value?.el
  if (v && !player.value?.reduced) v.play().catch(() => {})
}

onMounted(() => {
  const v = player.value?.el
  if (!v || player.value?.reduced) return
  // Keep the recording inside the chapter's stretch, fill its rule, then hand over to the next.
  let loop = 0
  const tick = () => {
    if (v.paused) { loop = 0; return }
    const [s, e] = stretch(active.value)
    if (v.currentTime >= e) {
      active.value = (active.value + 1) % chapters.value.length
      seek(active.value)
    }
    else if (v.currentTime < s - 0.4) v.currentTime = s
    list.value?.style.setProperty('--run', String(Math.min(1, Math.max(0, (v.currentTime - s) / (e - s)))))
    loop = requestAnimationFrame(tick)
  }
  const onPlay = () => { if (!loop) loop = requestAnimationFrame(tick) }
  v.addEventListener('play', onPlay)
  seek(active.value)
  onBeforeUnmount(() => {
    v.removeEventListener('play', onPlay)
    cancelAnimationFrame(loop)
  })
})
</script>

<template>
  <section id="vestta" class="vestta container-x" aria-labelledby="vestta-title">
    <div class="head">
      <h2 id="vestta-title" v-reveal class="h-section max-w-[15ch]">{{ t('home.vestta.title') }}</h2>
      <p v-reveal="1" class="lead max-w-[46ch]">{{ t('home.vestta.body') }}</p>
    </div>

    <div class="sheet crop-marks">
      <figure class="screen">
        <SheetWindow media="vestta-tour" :label="t('home.vestta.sheet.window')" :status="t('home.vestta.sheet.status')">
          <ScreenVideo ref="player" name="vestta-tour" :label="t('home.vestta.video')" fill />
        </SheetWindow>
        <figcaption class="note">{{ t('home.vestta.note') }}</figcaption>
      </figure>

      <div class="facts">
        <SheetReg :tag="t('home.vestta.sheet.tag')" tone="oxide" meta="vestta.io" />
        <SheetSpec :rows="spec" class="spec" />
        <div class="links">
          <UiButton :to="localePath({ name: 'projects-slug', params: { slug: 'vestta' } })" variant="ghost">{{ t('home.vestta.case') }}</UiButton>
          <a class="link-more" href="https://www.vestta.io" target="_blank" rel="noopener">
            {{ t('home.vestta.live') }} <ChevronRight aria-hidden="true" />
          </a>
        </div>
      </div>

      <ol ref="list" class="chapters" :aria-label="t('home.vestta.chapters')">
        <li v-for="(c, i) in chapters" :key="c.id" class="chapter" :class="{ on: active === i }">
          <span class="rule" aria-hidden="true" />
          <span class="time tag" :class="active === i ? 'tag-paper' : 'tag-line'">
            <span class="sr-only">{{ t('home.vestta.sheet.at', { from: clock(stretch(i)[0]), to: clock(stretch(i)[1]) }) }}</span>
            <span aria-hidden="true">{{ clock(stretch(i)[0]) }}–{{ clock(stretch(i)[1]) }}</span>
          </span>
          <h3 class="chapter-title">
            <button type="button" :aria-pressed="active === i" :aria-label="t('home.vestta.play', { name: c.t })" @click="choose(i)">{{ c.t }}</button>
          </h3>
          <p class="chapter-body">{{ c.d }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.vestta { padding-top: var(--section); }
.head { display: grid; gap: 1.5rem var(--gutter); align-items: end; }
@media (min-width: 64rem) { .head { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }

/* The sheet: the window and its spec side by side, the chapters ruled underneath. */
.sheet {
  margin-top: clamp(3rem, 6vw, 5rem);
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  border-block: 1px solid var(--color-line-strong);
}
.screen { padding: clamp(1.75rem, 3vw, 2.75rem) 0; }
.note { margin-top: 0.875rem; font-size: 0.8125rem; color: var(--color-mute); }
.facts { display: grid; align-content: start; gap: 1.5rem; padding-bottom: clamp(1.75rem, 3vw, 2.75rem); }
.links { display: flex; flex-wrap: wrap; align-items: center; gap: 0.875rem 1.75rem; margin-top: 0.5rem; }

.chapters { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); border-top: 1px solid var(--color-line); }
.chapter { position: relative; display: grid; align-content: start; gap: 0.75rem; padding: 1.5rem 1rem 1.75rem 0; }
.chapter:nth-child(even) { padding: 1.5rem 0 1.75rem 1rem; border-left: 1px solid var(--color-line); }
.chapter:nth-child(n + 3) { border-top: 1px solid var(--color-line); }
/* The chapter playing fills its rule as its stretch runs. */
.rule { position: absolute; inset: -1px 0 auto; height: 2px; transform: scaleX(0); transform-origin: 0 50%; background: var(--color-ink); }
.chapter.on .rule { transform: scaleX(var(--run, 0)); }
.time { justify-self: start; font-variant-numeric: tabular-nums; }
.chapter-title { font-size: clamp(1.125rem, 1rem + 0.4vw, 1.3125rem); font-weight: 700; line-height: 1.25; letter-spacing: -0.015em; }
.chapter-title button { color: var(--color-ink-2); text-align: left; transition: color 0.4s var(--ease-out-quart); }
/* The whole cell answers the press. */
.chapter-title button::after { content: ""; position: absolute; inset: 0; }
.chapter-body { max-width: 36ch; font-size: 0.9375rem; color: var(--color-mute); transition: color 0.4s var(--ease-out-quart); }
.chapter.on .chapter-title button, .chapter:hover .chapter-title button { color: var(--color-ink); }
.chapter.on .chapter-body { color: var(--color-ink-2); }

@media (min-width: 64rem) {
  .sheet { grid-template-columns: minmax(0, 8fr) minmax(0, 4fr); }
  .screen { padding: 2.75rem clamp(1.75rem, 3vw, 3rem) 2.75rem 0; border-right: 1px solid var(--color-line); }
  .facts { padding: 2.75rem 0 2.75rem clamp(1.75rem, 3vw, 3rem); }
  .chapters { grid-column: 1 / -1; grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .chapter, .chapter:nth-child(even) { padding: 1.75rem clamp(1.25rem, 2vw, 1.75rem) 2rem; border-top: 0; }
  .chapter + .chapter { border-left: 1px solid var(--color-line); }
  .chapter:first-child { padding-left: 0; }
  .chapter:last-child { padding-right: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .chapter-title button, .chapter-body { transition: none; }
}
</style>
