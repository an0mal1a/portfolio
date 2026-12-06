<script setup lang="ts">
import { STORY, STORY_INTRO } from '~/content/story'

/**
 * The story, one year per chapter, hanging from a course down the left. As the
 * visitor reads, the course fills to the chapter being read and each year it
 * reaches lights up. Without JavaScript or with reduced motion the whole course
 * is lit and nothing moves.
 */
const { t, locale } = useI18n()
const lang = computed(() => (locale.value === 'en' ? 'en' as const : 'es' as const))
const intro = computed(() => STORY_INTRO[lang.value] || t('about.story.lead'))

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
      <p v-reveal="1" class="lead max-w-[46ch]">{{ intro }}</p>
    </div>

    <div ref="list" class="timeline">
      <span class="course" aria-hidden="true" />
      <ol class="chapters">
        <li v-for="(c, i) in STORY" :key="c.year" ref="items" class="chapter" :class="{ reached: i <= reached }">
          <p class="year tabular">{{ c.year }}</p>
          <div>
            <h3 class="title">{{ c.title[lang] }}</h3>
            <p class="body">{{ c.body[lang] }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.story { padding-top: var(--section); }
.head { display: grid; gap: 1.5rem var(--gutter); align-items: end; }
@media (min-width: 64rem) { .head { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }

.timeline { position: relative; margin-top: clamp(3rem, 6vw, 5rem); }
/* The course: a hairline down the left that fills to the chapter being read. */
.course { position: absolute; top: 0.75rem; bottom: 0; left: 0.25rem; width: 1px; background: var(--color-line); }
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
  gap: 0.5rem 1.5rem;
  padding: 0 0 clamp(2.75rem, 6vw, 4.5rem) 2rem;
}
.chapter:last-child { padding-bottom: 0; }
/* Each year's stop on the course. */
.chapter::before {
  content: "";
  position: absolute;
  top: 0.6rem;
  left: 0;
  width: 0.5625rem;
  height: 0.5625rem;
  border-radius: 999px;
  background: var(--color-ground);
  box-shadow: 0 0 0 1px var(--color-line-strong);
  transition: background-color 0.5s var(--ease-out-quart), box-shadow 0.5s var(--ease-out-quart);
}
.chapter.reached::before { background: var(--color-ink); box-shadow: 0 0 0 1px var(--color-ink); }
.year {
  font-size: clamp(1.75rem, 1.3rem + 1.8vw, 3.25rem);
  font-weight: 720;
  line-height: 1;
  letter-spacing: -0.03em;
  color: var(--color-mute);
  transition: color 0.6s var(--ease-out-quart);
}
.chapter.reached .year { color: var(--color-ink); }
.title { font-size: clamp(1.1875rem, 1rem + 0.5vw, 1.4375rem); font-weight: 700; line-height: 1.25; letter-spacing: -0.015em; }
.body { margin-top: 0.625rem; max-width: 62ch; color: var(--color-ink-2); }

@media (min-width: 48rem) {
  .chapter { grid-template-columns: clamp(7rem, 14vw, 12rem) minmax(0, 1fr); padding-left: 2.5rem; }
  .chapter::before { top: 1.1rem; }
  .title { margin-top: 0.375rem; }
}
@media (prefers-reduced-motion: reduce) {
  .chapter::before, .year { transition: none; }
}
</style>
