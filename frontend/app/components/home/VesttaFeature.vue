<script setup lang="ts">
import { ChevronRight } from '@lucide/vue'

/**
 * The flagship, told in chapters. Each fact is a stretch of the real recording:
 * the screen stays on the stage while the chapters pass, and the one being read
 * plays its stretch on a loop, with its rule filling as it runs. Pressing a
 * chapter plays it at once.
 *
 * Wide screens: copy and chapters on the left, the screen in perspective on the
 * right, running off the edge, turning towards the visitor as it arrives.
 * Phones: the screen stands up as it arrives and stays under the header while
 * the chapters scroll beneath it.
 *
 * Without JavaScript every chapter is readable and the recording loops whole;
 * with reduced motion nothing moves and the recording waits on its poster.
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

const active = ref(0)
const stage = ref<HTMLElement | null>(null)
const list = ref<HTMLElement | null>(null)
const items = ref<HTMLElement[]>([])
const player = ref<{ el: HTMLVideoElement | null, reduced: boolean } | null>(null)

const stretch = (i: number) => STRETCH[chapters.value[i]?.id ?? ''] ?? [0, 0]

function seek(i: number) {
  const v = player.value?.el
  if (!v) return
  const go = () => { v.currentTime = stretch(active.value)[0] }
  if (v.readyState >= 1) go()
  else v.addEventListener('loadedmetadata', go, { once: true })
}

// A press wins over the scroll position until the visitor scrolls on.
let pinnedAt: number | null = null
function choose(i: number) {
  pinnedAt = window.scrollY
  if (active.value !== i) active.value = i
  seek(i)
  const v = player.value?.el
  if (v && !player.value?.reduced) v.play().catch(() => {})
}

watch(active, i => seek(i))

onMounted(() => {
  const fig = stage.value
  if (!fig) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const wide = window.matchMedia('(min-width: 64rem)')
  const ease = (p: number) => 1 - (1 - p) ** 3
  const clamp = (n: number) => Math.min(1, Math.max(0, n))

  // The chapter being read: beside the screen, the last one whose top has crossed the
  // middle of the viewport; under it (phones), the first whose title is still in sight.
  let raf = 0
  const update = () => {
    raf = 0
    const r = fig.getBoundingClientRect()
    const vh = window.innerHeight
    const stuckAt = Number.parseFloat(getComputedStyle(fig).top) || 0
    if (!reduced) fig.style.setProperty('--p', String(ease(clamp((vh - r.top) / Math.max(1, vh - stuckAt)))))
    if (pinnedAt !== null && Math.abs(window.scrollY - pinnedAt) < 120) return
    pinnedAt = null
    let next = 0
    if (wide.matches) items.value.forEach((el, i) => { if (el.getBoundingClientRect().top < vh * 0.56) next = i })
    else {
      next = items.value.findIndex(el => (el.querySelector('h3')?.getBoundingClientRect().bottom ?? 0) > r.bottom + 12)
      if (next === -1) next = items.value.length - 1
    }
    if (next !== active.value) active.value = next
  }
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
  window.addEventListener('scroll', onScroll, { passive: true })
  wide.addEventListener('change', update)
  update()

  // Keep the recording inside the chapter's stretch, and fill its rule as it plays.
  let loop = 0
  const tick = () => {
    const v = player.value?.el
    if (!v || v.paused) { loop = 0; return }
    const [s, e] = stretch(active.value)
    if (v.currentTime >= e || v.currentTime < s - 0.4) v.currentTime = s
    list.value?.style.setProperty('--run', String(clamp((v.currentTime - s) / (e - s))))
    loop = requestAnimationFrame(tick)
  }
  const onPlay = () => { if (!loop) loop = requestAnimationFrame(tick) }
  const v = player.value?.el
  if (v && !reduced) {
    v.addEventListener('play', onPlay)
    seek(active.value)
  }

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    wide.removeEventListener('change', update)
    v?.removeEventListener('play', onPlay)
    cancelAnimationFrame(raf)
    cancelAnimationFrame(loop)
  })
})
</script>

<template>
  <section id="vestta" class="vestta" aria-labelledby="vestta-title">
    <div class="story container-x">
      <div class="head">
        <h2 id="vestta-title" v-reveal class="title h-section">{{ t('home.vestta.title') }}</h2>
        <p v-reveal="1" class="body lead">{{ t('home.vestta.body') }}</p>
      </div>

      <figure ref="stage" class="stage">
        <div class="screen">
          <ScreenVideo ref="player" name="vestta-tour" :label="t('home.vestta.video')" />
        </div>
        <figcaption class="note">{{ t('home.vestta.note') }}</figcaption>
      </figure>

      <ol ref="list" class="chapters" :aria-label="t('home.vestta.chapters')">
        <li v-for="(c, i) in chapters" :key="c.id" ref="items" class="chapter" :class="{ on: active === i }">
          <span class="rule" aria-hidden="true" />
          <h3 class="chapter-title">
            <button type="button" :aria-pressed="active === i" :aria-label="t('home.vestta.play', { name: c.t })" @click="choose(i)">{{ c.t }}</button>
          </h3>
          <p class="chapter-body">{{ c.d }}</p>
        </li>
      </ol>

      <div class="links">
        <UiButton :to="localePath({ name: 'projects-slug', params: { slug: 'vestta' } })" variant="ghost">{{ t('home.vestta.case') }}</UiButton>
        <a class="link-more" href="https://www.vestta.io" target="_blank" rel="noopener">
          {{ t('home.vestta.live') }} <ChevronRight aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* `clip`, not `hidden`: a hidden overflow would become the sticky screen's scroller. */
.vestta { overflow-x: clip; padding-top: var(--section); padding-bottom: 1.5rem; }
.story {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas: "head" "stage" "chapters" "links";
}
.head { grid-area: head; }
.title { max-width: 15ch; }
.body { margin-top: clamp(1.25rem, 2.2vw, 1.75rem); max-width: 44ch; }

.stage {
  --p: 1;
  grid-area: stage;
  position: sticky;
  z-index: 1;
  top: var(--header-h);
  margin-top: 2.5rem;
  padding-top: 0.75rem;
  background: var(--color-ground);
  perspective: 1000px;
}
/* The chapters pass under the screen and fade out against the stage floor. */
.stage::after {
  content: "";
  position: absolute;
  inset: 100% 0 auto;
  height: 2.5rem;
  background: linear-gradient(var(--color-ground), transparent);
  pointer-events: none;
}
.screen {
  overflow: hidden;
  border-radius: var(--radius-screen);
  background: var(--color-screen-paper, #f4f3f0);
  box-shadow: 0 1px 0 rgb(238 234 227 / 0.1) inset, 0 36px 70px -24px rgb(0 0 0 / 0.85);
  /* Phones: the screen stands up off the stage floor as it arrives. */
  transform-origin: 50% 100%;
  transform: rotateX(calc((1 - var(--p)) * 38deg)) scale(calc(0.9 + var(--p) * 0.1));
  filter: brightness(calc(0.4 + var(--p) * 0.6));
  will-change: transform;
}
.note { margin-top: 0.75rem; font-size: 0.8125rem; color: var(--color-mute); }

.chapters { grid-area: chapters; margin-top: 1.5rem; display: grid; grid-template-columns: minmax(0, 1fr); }
.chapter {
  position: relative;
  min-height: 24svh;
  padding: 1.25rem 0 2rem;
}
/* Each chapter hangs from a rule; the one being read fills it as its stretch plays. */
.rule { position: absolute; inset: 0 0 auto; height: 1px; background: var(--color-line); }
.rule::after {
  content: "";
  position: absolute;
  inset: 0 auto auto 0;
  width: 100%;
  height: 2px;
  border-radius: 2px;
  background: var(--color-ink);
  transform: scaleX(0);
  transform-origin: 0 50%;
}
.chapter.on .rule::after { transform: scaleX(var(--run, 0)); }
.chapter-title { font-size: clamp(1.1875rem, 1rem + 0.5vw, 1.4375rem); font-weight: 700; line-height: 1.25; letter-spacing: -0.015em; }
.chapter-title button { color: var(--color-ink-2); text-align: left; transition: color 0.4s var(--ease-out-quart); }
/* The whole chapter answers the press. */
.chapter-title button::after { content: ""; position: absolute; inset: 0; }
.chapter-body { margin-top: 0.5rem; max-width: 40ch; color: var(--color-mute); transition: color 0.4s var(--ease-out-quart); }
.chapter.on .chapter-title button, .chapter:hover .chapter-title button { color: var(--color-ink); }
.chapter.on .chapter-body { color: var(--color-ink-2); }

.links { grid-area: links; margin-top: 1rem; display: flex; flex-wrap: wrap; align-items: center; gap: 0.875rem 1.75rem; }

@media (min-width: 64rem) {
  .story {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    grid-template-areas: "head stage" "chapters stage" "links stage";
    grid-template-rows: auto auto 1fr;
    column-gap: clamp(2.5rem, 5vw, 5.5rem);
  }
  /* The screen runs past the right edge of the page and turns towards the visitor. */
  .stage {
    align-self: start;
    top: calc(var(--header-h) + clamp(1.5rem, 8svh, 5rem));
    margin: 0 calc(var(--gutter) * -1 - 18vw) 0 0;
    padding-top: 0;
    background: none;
    perspective: 1800px;
    perspective-origin: 0% 50%;
  }
  .stage::after { display: none; }
  .screen {
    transform-origin: 0% 50%;
    transform: translateX(calc((1 - var(--p)) * 8%)) rotateY(calc(30deg - var(--p) * 18deg)) rotateX(calc((1 - var(--p)) * 6deg));
    filter: none;
  }
  .note { margin-top: 1rem; }
  .chapters { margin-top: clamp(2.5rem, 4.5vw, 3.5rem); }
  .chapter { min-height: clamp(9.5rem, 25svh, 15rem); padding-top: 1.5rem; }
  .links { align-self: start; margin-top: 0.5rem; }
}

@media (prefers-reduced-motion: reduce) {
  .stage { --p: 1 !important; }
  .chapter-title button, .chapter-body { transition: none; }
}
</style>
