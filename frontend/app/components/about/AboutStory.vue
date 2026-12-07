<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { STORY, type StoryChapter } from '~/content/story'

/**
 * The owner's story, summarised as a builder's log: one entry per age or year
 * hanging from a course down the left, each with its tag, one or two of the
 * owner's own sentences, what it left behind (spec rows) and, when it shipped
 * something, the window of that work (its recording plays while a fine pointer
 * rests on the entry). The log ends on the way to the whole story (/mi-historia). As the visitor reads, the course fills to the entry being
 * read and each year it reaches lights up. Without JavaScript or with reduced
 * motion the whole course is lit and nothing moves.
 */
const { t, locale } = useI18n()
const localePath = useLocalePath()
const lang = computed(() => (locale.value === 'en' ? 'en' as const : 'es' as const))
const words = computed(() => STORY.flatMap(c => c.body[lang.value]).join(' ').split(/\s+/).length)
const minutes = computed(() => Math.max(1, Math.round(words.value / 220)))
const markOf = (c: StoryChapter) => (typeof c.mark === 'string' ? c.mark : c.mark[lang.value])

const list = ref<HTMLElement | null>(null)
const items = ref<HTMLElement[]>([])
const reached = ref(STORY.length - 1)

onMounted(() => {
  const el = list.value
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  el.dataset.live = ''
  let raf = 0
  const update = () => {
    raf = 0
    const line = window.innerHeight * 0.6
    const r = el.getBoundingClientRect()
    el.style.setProperty('--read', String(Math.min(1, Math.max(0, (line - r.top) / r.height))))
    let next = -1
    items.value.forEach((li, i) => { if (li.getBoundingClientRect().top < line) next = i })
    reached.value = next
  }
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
  window.addEventListener('scroll', onScroll, { passive: true })
  update()
  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    cancelAnimationFrame(raf)
  })
})
</script>

<template>
  <section class="story container-x" aria-labelledby="story-title">
    <div class="head">
      <h2 id="story-title" v-reveal class="h-section max-w-[14ch]">{{ t('about.story.title') }}</h2>
      <p v-reveal="1" class="lead max-w-[46ch]">{{ t('about.story.lead') }}</p>
    </div>

    <div ref="list" class="timeline crop-marks">
      <span class="course" aria-hidden="true" />
      <ol class="chapters">
        <li v-for="(c, i) in STORY" :key="markOf(c)" ref="items" class="chapter" :class="{ reached: i <= reached }" :data-window-host="c.window ? '' : undefined">
          <p class="mark tabular">{{ markOf(c) }}<span v-if="c.unit" class="unit">{{ c.unit[lang] }}</span></p>
          <div class="entry">
            <SheetReg :tag="c.tag[lang]" :tone="c.tone" />
            <h3 class="title">{{ c.title[lang] }}</h3>
            <p class="body">{{ c.excerpt[lang] }}</p>
            <div class="proof" :class="{ 'with-window': c.window }">
              <SheetSpec :rows="c.spec[lang]" />
              <SheetWindow v-if="c.window" :media="c.window.media" :label="c.window.label" :status="c.window.status[lang]" />
            </div>
          </div>
        </li>
      </ol>
      <div class="more">
        <UiButton :to="localePath('story')" variant="ghost">
          {{ t('about.story.more') }}
          <template #icon><ArrowRight aria-hidden="true" /></template>
        </UiButton>
        <span class="note tabular">{{ t('about.story.moreNote', { n: minutes }) }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.story { padding-top: var(--section); }
.head { display: grid; gap: 1.5rem var(--gutter); align-items: end; }
@media (min-width: 64rem) { .head { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }

.timeline {
  --pad: clamp(2rem, 4vw, 3rem);
  position: relative;
  margin-top: clamp(3rem, 6vw, 5rem);
  border-block: 1px solid var(--color-line-strong);
}
/* The course: a hairline down the left that fills to the entry being read. */
.course { position: absolute; top: calc(var(--pad) + 0.75rem); bottom: var(--pad); left: 0.25rem; width: 1px; background: var(--color-line); }
.course::after {
  content: "";
  position: absolute;
  inset: 0 auto 0 -0.5px;
  width: 2px;
  border-radius: 2px;
  background: var(--color-ink);
  transform-origin: 50% 0;
}
.timeline[data-live] .course::after { transform: scaleY(var(--read, 0)); }

.chapter {
  position: relative;
  display: grid;
  gap: 1rem 1.5rem;
  padding: var(--pad) 0 var(--pad) 2rem;
}
/* Hairlines between the entries, clear of the course. */
.chapter + .chapter::after { content: ""; position: absolute; top: 0; left: 2rem; right: 0; border-top: 1px solid var(--color-line); }
/* Each year's stop on the course. */
.chapter::before {
  content: "";
  position: absolute;
  top: calc(var(--pad) + 0.6rem);
  left: 0;
  width: 0.5625rem;
  height: 0.5625rem;
  border-radius: 999px;
  background: var(--color-ground);
  box-shadow: 0 0 0 1px var(--color-line-strong);
  transition: background-color 0.5s var(--ease-out-quart), box-shadow 0.5s var(--ease-out-quart);
}
.chapter.reached::before { background: var(--color-ink); box-shadow: 0 0 0 1px var(--color-ink); }
.mark {
  font-size: clamp(2.25rem, 1.5rem + 2.6vw, 4.25rem);
  font-weight: 740;
  line-height: 0.9;
  letter-spacing: -0.04em;
  color: var(--color-mute);
  transition: color 0.6s var(--ease-out-quart);
}
/* "años" under an age, small enough to keep the mark one word. */
.unit { display: block; margin-top: 0.5rem; font-size: 0.9375rem; font-weight: 600; letter-spacing: 0; line-height: 1.2; }
.chapter.reached .mark { color: var(--color-ink); }
.entry { display: grid; align-content: start; min-width: 0; }
.title { margin-top: 1.25rem; font-size: clamp(1.3125rem, 1.05rem + 0.8vw, 1.75rem); font-weight: 720; line-height: 1.15; letter-spacing: -0.022em; }
.body { margin-top: 0.75rem; max-width: 64ch; color: var(--color-ink-2); text-wrap: pretty; }
.proof { display: grid; gap: 1.75rem; margin-top: 1.5rem; }

/* The way to the whole story, at the foot of the log. */
.more { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem 1.25rem; padding: 0 0 var(--pad) 2rem; }
.note { font-size: 0.9375rem; color: var(--color-mute); }

@media (min-width: 48rem) {
  .more { padding-left: calc(2.5rem + clamp(7rem, 14vw, 12rem) + 1.5rem); }
  .chapter { grid-template-columns: clamp(7rem, 14vw, 12rem) minmax(0, 1fr); padding-left: 2.5rem; }
  .chapter + .chapter::after { left: 2.5rem; }
  .chapter::before { top: calc(var(--pad) + 1rem); }
}
/* The window sits beside the spec once there is room for both. */
@media (min-width: 72rem) {
  .proof.with-window { grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); align-items: start; gap: clamp(1.75rem, 3vw, 3rem); }
}
@media (prefers-reduced-motion: reduce) {
  .chapter::before, .mark { transition: none; }
}
</style>
