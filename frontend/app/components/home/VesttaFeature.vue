<script setup lang="ts">
import { ArrowUpRight, Pause, Play } from '@lucide/vue'

/**
 * The flagship, shown the way Apple shows a product: a centred heading, the real
 * tour of the CRM in one large rounded screen, and under it a segmented control
 * with the tour's chapters. The recording walks through them in order (the
 * playing segment fills as its stretch runs, then the next takes over); pressing
 * a segment jumps there, and the round button pauses or resumes the recording.
 *
 * Without JavaScript the first chapter reads as chosen and the poster stays; with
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
const stretch = (i: number) => STRETCH[chapters.value[i]?.id ?? ''] ?? [0, 0]

const active = ref(0)
const playing = ref(false)
const motion = ref(false)
const track = ref<HTMLElement | null>(null)
const player = ref<{ el: HTMLVideoElement | null, reduced: boolean, held: boolean } | null>(null)

function seek(i: number) {
  const v = player.value?.el
  if (!v) return
  const go = () => { v.currentTime = stretch(i)[0] }
  if (v.readyState >= 1) go()
  else v.addEventListener('loadedmetadata', go, { once: true })
}

/** Phones: which ends of the segment track have more segments past them (they fade there). */
const more = ref({ start: false, end: false })
function edges() {
  const el = track.value
  if (!el) return
  more.value = { start: el.scrollLeft > 4, end: el.scrollLeft < el.scrollWidth - el.clientWidth - 4 }
}

/** Keep the chosen segment in view inside its own track (phones), never by scrolling the page. */
function reveal(i: number) {
  const el = track.value
  const btn = el?.children[i] as HTMLElement | undefined
  if (!el || !btn || el.scrollWidth <= el.clientWidth) return
  el.scrollTo({ left: btn.offsetLeft - (el.clientWidth - btn.offsetWidth) / 2, behavior: 'smooth' })
}

function choose(i: number) {
  active.value = i
  track.value?.style.setProperty('--run', '0')
  seek(i)
  reveal(i)
  const p = player.value
  if (p?.el && !p.reduced) {
    p.held = false
    p.el.play().catch(() => {})
  }
}

function toggle() {
  const p = player.value
  if (!p?.el) return
  if (p.el.paused) {
    p.held = false
    p.el.play().catch(() => {})
  }
  else {
    p.held = true
    p.el.pause()
  }
}

onMounted(() => {
  edges()
  window.addEventListener('resize', edges, { passive: true })
  onBeforeUnmount(() => window.removeEventListener('resize', edges))
  const v = player.value?.el
  if (!v || player.value?.reduced) return
  motion.value = true
  // Keep the recording inside the chapter's stretch, fill its segment, then hand over to the next.
  let loop = 0
  const tick = () => {
    if (v.paused) { loop = 0; return }
    const [s, e] = stretch(active.value)
    if (v.currentTime >= e) {
      active.value = (active.value + 1) % chapters.value.length
      seek(active.value)
      reveal(active.value)
    }
    else if (v.currentTime < s - 0.4) v.currentTime = s
    track.value?.style.setProperty('--run', String(Math.min(1, Math.max(0, (v.currentTime - s) / (e - s)))))
    loop = requestAnimationFrame(tick)
  }
  const onPlay = () => {
    playing.value = true
    if (!loop) loop = requestAnimationFrame(tick)
  }
  const onPause = () => { playing.value = false }
  v.addEventListener('play', onPlay)
  v.addEventListener('pause', onPause)
  seek(active.value)
  onBeforeUnmount(() => {
    v.removeEventListener('play', onPlay)
    v.removeEventListener('pause', onPause)
    cancelAnimationFrame(loop)
  })
})
</script>

<template>
  <section id="vestta" class="vestta container-x" aria-labelledby="vestta-title">
    <header class="head">
      <h2 id="vestta-title" v-reveal class="h-section title">{{ t('home.vestta.title') }}</h2>
      <p v-reveal="1" class="lead body">{{ t('home.vestta.body') }}</p>
      <div v-reveal="2" class="links">
        <UiButton :to="localePath({ name: 'projects-slug', params: { slug: 'vestta' } })" variant="ghost">{{ t('home.vestta.case') }}</UiButton>
        <a class="link-more" href="https://www.vestta.io" target="_blank" rel="noopener">
          {{ t('home.vestta.live') }} <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </header>

    <figure class="screen">
      <ScreenVideo ref="player" name="vestta-tour" :label="t('home.vestta.video')" fill />
    </figure>

    <div class="controls">
      <ol ref="track" class="segments" :class="{ 'more-start': more.start, 'more-end': more.end }" :aria-label="t('home.vestta.chapters')" @scroll.passive="edges">
        <li v-for="(c, i) in chapters" :key="c.id">
          <button
            type="button"
            class="segment"
            :class="{ on: active === i }"
            :aria-pressed="active === i"
            :aria-describedby="`vestta-d-${i}`"
            @click="choose(i)"
          >
            <span class="fill" aria-hidden="true" />
            <span class="label">{{ c.t }}</span>
          </button>
        </li>
      </ol>
      <button v-if="motion" type="button" class="round-btn" :aria-label="playing ? t('home.vestta.pause') : t('home.vestta.resume')" @click="toggle">
        <Pause v-if="playing" aria-hidden="true" />
        <Play v-else aria-hidden="true" />
      </button>
    </div>

    <div class="captions">
      <p v-for="(c, i) in chapters" :id="`vestta-d-${i}`" :key="c.id" class="caption" :class="{ on: active === i }">
        <b class="caption-title">{{ c.t }}.</b> {{ c.d }}
      </p>
    </div>
    <p class="note">{{ t('home.vestta.note') }}</p>
  </section>
</template>

<style scoped>
.vestta { padding-top: var(--section); }

/* Centred, as a product page opens. */
.head { display: grid; justify-items: center; text-align: center; }
.title { max-width: 16ch; }
.body { margin-top: 1.25rem; max-width: 44ch; }
.links { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 0.875rem 1.75rem; margin-top: 2rem; }

/* One large rounded screen, lit from above. */
.screen {
  position: relative;
  max-width: 68rem;
  aspect-ratio: 16 / 10;
  margin: clamp(2.75rem, 6vw, 4.5rem) auto 0;
  overflow: hidden;
  border-radius: var(--radius-tile);
  background: var(--color-screen-paper, #f4f3f0);
  box-shadow: 0 0 0 1px rgb(238 234 227 / 0.08), 0 40px 80px -40px rgb(0 0 0 / 0.9);
}

/* The chapters as a segmented control; the playing segment fills as its stretch runs. */
.controls { display: flex; align-items: center; justify-content: center; gap: 0.75rem; margin-top: clamp(1.5rem, 3vw, 2rem); }
.segments {
  display: flex;
  gap: 0.25rem;
  min-width: 0;
  padding: 0.25rem;
  border-radius: 999px;
  background: var(--color-tile);
  overflow-x: auto;
  scrollbar-width: none;
}
.segments::-webkit-scrollbar { display: none; }
/* More segments past an edge: that edge fades, so the track reads as one that scrolls. */
.segments.more-end { mask-image: linear-gradient(to right, #000 calc(100% - 3rem), transparent); }
.segments.more-start { mask-image: linear-gradient(to right, transparent, #000 3rem); }
.segments.more-start.more-end { mask-image: linear-gradient(to right, transparent, #000 3rem, #000 calc(100% - 3rem), transparent); }
.segment {
  position: relative;
  display: inline-flex;
  align-items: center;
  height: 2.5rem;
  padding: 0 1.125rem;
  overflow: hidden;
  border-radius: 999px;
  font-size: 0.9375rem;
  font-weight: 600;
  white-space: nowrap;
  color: var(--color-mute);
  transition: color 0.3s var(--ease-out-quart), background-color 0.3s var(--ease-out-quart);
}
.segment:hover { color: var(--color-ink); }
.segment.on { background: var(--color-tile-2); color: var(--color-ink); }
.fill { position: absolute; inset: 0; border-radius: inherit; background: rgb(238 234 227 / 0.1); transform: scaleX(0); transform-origin: 0 50%; }
.segment.on .fill { transform: scaleX(var(--run, 0)); }
.label { position: relative; }
.segment:focus-visible { outline-offset: -2px; }

/* What the playing chapter shows: one line under the control, the rest kept for assistive tech. */
.captions { display: grid; margin-top: 1.25rem; text-align: center; }
.caption {
  grid-area: 1 / 1;
  justify-self: center;
  max-width: 40ch;
  color: var(--color-ink-2);
  opacity: 0;
  visibility: hidden;
  transform: translateY(0.375rem);
  transition: opacity 0.45s var(--ease-out-quart), transform 0.6s var(--ease-out-expo), visibility 0s linear 0.45s;
}
.caption.on { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }
.caption-title { font-weight: 700; color: var(--color-ink); }
.note { margin-top: 0.75rem; text-align: center; font-size: 0.8125rem; color: var(--color-mute); }

/* Wide screens name the chapter in its segment; the caption only says what it does. */
@media (min-width: 48rem) {
  .caption-title { display: none; }
}
/* Phones: the segments scroll inside their own track. */
@media (max-width: 47.99rem) {
  .controls { justify-content: flex-start; }
  .segments { flex: 1; }
  .segment { height: 2.75rem; padding: 0 1rem; }
}

@media (prefers-reduced-motion: reduce) {
  .caption, .segment { transition: none; }
}
</style>
