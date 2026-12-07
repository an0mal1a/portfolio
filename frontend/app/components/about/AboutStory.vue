<script setup lang="ts">
import { ArrowRight, ChevronLeft, ChevronRight } from '@lucide/vue'
import { STORY } from '~/content/story'

/**
 * The owner's story, summarised as a carousel of graphite tiles: one per stage
 * (title and one or two of the owner's own sentences, no ages or years), ending
 * on a tile that opens the whole story (/mi-historia). The row runs from the
 * container's edge to the window's, scroll-snapped and keyboard scrollable, with
 * paddles under it.
 */
const { t, locale } = useI18n()
const localePath = useLocalePath()
const lang = computed(() => (locale.value === 'en' ? 'en' as const : 'es' as const))
const words = computed(() => STORY.flatMap(c => c.body[lang.value]).join(' ').split(/\s+/).length)
const minutes = computed(() => Math.max(1, Math.round(words.value / 220)))

const rail = ref<HTMLElement | null>(null)
const atStart = ref(true)
const atEnd = ref(false)

function sync() {
  const el = rail.value
  if (!el) return
  atStart.value = el.scrollLeft < 8
  atEnd.value = el.scrollLeft > el.scrollWidth - el.clientWidth - 8
}
function step(dir: 1 | -1) {
  const el = rail.value
  const tile = el?.querySelector('li')
  if (!el || !tile) return
  const gap = Number.parseFloat(getComputedStyle(el).columnGap) || 0
  const per = Math.max(1, Math.floor((el.clientWidth + gap) / (tile.getBoundingClientRect().width + gap)) - 1)
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollBy({ left: dir * per * (tile.getBoundingClientRect().width + gap), behavior: reduced ? 'auto' : 'smooth' })
}
onMounted(sync)
</script>

<template>
  <section class="story" aria-labelledby="story-title">
    <header class="head container-x">
      <h2 id="story-title" v-reveal class="h-section max-w-[14ch]">{{ t('about.story.title') }}</h2>
      <p v-reveal="1" class="lead max-w-[46ch]">{{ t('about.story.lead') }}</p>
    </header>

    <ol ref="rail" class="rail" tabindex="0" :aria-label="t('about.story.list')" @scroll.passive="sync">
      <li v-for="c in STORY" :key="c.title.es" class="tile stage">
        <h3 class="title">{{ c.title[lang] }}</h3>
        <p class="excerpt">{{ c.excerpt[lang] }}</p>
      </li>
      <li class="tile stage closing">
        <NuxtLinkLocale to="story" class="closing-link">
          <span class="round-btn closing-arrow" aria-hidden="true"><ArrowRight /></span>
          <span class="title">{{ t('about.story.more') }}</span>
          <span class="closing-note tabular">{{ t('about.story.moreNote', { n: minutes }) }}</span>
        </NuxtLinkLocale>
      </li>
    </ol>

    <div class="foot container-x">
      <!-- Phones only: there the paddles hide and the closing tile is many swipes away. -->
      <div class="more">
        <UiButton :to="localePath('story')" variant="ghost">
          {{ t('about.story.more') }}
          <template #icon><ArrowRight aria-hidden="true" /></template>
        </UiButton>
      </div>
      <div class="paddles">
        <button type="button" class="round-btn" :disabled="atStart" :aria-label="t('about.story.prev')" @click="step(-1)"><ChevronLeft aria-hidden="true" /></button>
        <button type="button" class="round-btn" :disabled="atEnd" :aria-label="t('about.story.next')" @click="step(1)"><ChevronRight aria-hidden="true" /></button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.story { padding-top: var(--section); }
.head { display: grid; gap: 1.25rem; }

/* The row starts at the container's edge and runs out to the window's. */
.rail {
  --edge: max(var(--gutter), calc((100% - 90rem) / 2 + var(--gutter)));
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: clamp(16.5rem, 78vw, 22.5rem);
  column-gap: clamp(0.875rem, 1.6vw, 1.25rem);
  margin-top: clamp(2.5rem, 5vw, 3.75rem);
  padding: 0 var(--edge) 0.5rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: var(--edge);
  scrollbar-width: none;
}
.rail::-webkit-scrollbar { display: none; }
.rail:focus-visible { outline-offset: -2px; }

/* A stage: what happened, and the owner's words straight under it. */
.stage {
  padding: clamp(1.5rem, 2.4vw, 2rem) clamp(1.5rem, 2.4vw, 2rem) clamp(1.75rem, 2.8vw, 2.25rem);
  scroll-snap-align: start;
}
.title { display: block; font-size: clamp(1.375rem, 1.15rem + 0.6vw, 1.75rem); font-weight: 720; line-height: 1.12; letter-spacing: -0.024em; text-wrap: balance; }
.excerpt { margin-top: 1rem; font-size: 1.0625rem; color: var(--color-ink-2); line-height: 1.55; text-wrap: pretty; }

.foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem 2rem; margin-top: 1.75rem; }

/* The last tile opens the whole story. */
.closing { padding: 0; transition: background-color 0.3s var(--ease-out-quart); }
.closing-link { display: flex; flex-direction: column; justify-content: flex-end; height: 100%; padding: clamp(1.5rem, 2.4vw, 2rem); border-radius: inherit; }
.closing-arrow { margin-bottom: auto; }
.closing-note { margin-top: 0.5rem; font-size: 0.9375rem; color: var(--color-mute); }
.closing-link:focus-visible { outline-offset: -2px; }
@media (hover: hover) and (pointer: fine) {
  .closing:hover { background: var(--color-tile-2); }
  .closing:hover .closing-arrow { background: var(--color-ink); color: var(--color-ground); }
}
.paddles { display: flex; gap: 0.625rem; }
@media (max-width: 35rem) {
  .paddles { display: none; }
}
@media (min-width: 35.01rem) {
  .foot { justify-content: flex-end; }
  .more { display: none; }
}
</style>
