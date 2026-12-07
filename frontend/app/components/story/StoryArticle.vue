<script setup lang="ts">
import { STORY, STORY_ARTICLE, STORY_SIGN } from '~/content/story'
import { GITHUB_OWNER, STORY_LINKS, linkStory, type StoryLink } from '~/content/story-links'

/**
 * The owner's story whole, and nothing else: one column of text on the stage,
 * a discreet subtitle per stage, and the names it mentions (repositories,
 * platforms, people, projects) as links. Resting a fine pointer on a link, or
 * reaching it with the keyboard, previews where it goes; touch goes straight
 * there. Nothing else moves.
 */
const { t, locale } = useI18n()
const localePath = useLocalePath()
const lang = computed(() => (locale.value === 'en' ? 'en' as const : 'es' as const))

const pieces = computed(() => linkStory(STORY.map(c => c.body[lang.value]), lang.value))
const words = computed(() => STORY.flatMap(c => c.body[lang.value]).join(' ').split(/\s+/).length)
const minutes = computed(() => Math.max(1, Math.round(words.value / 220)))
const day = new Date(`${STORY_ARTICLE.published}T12:00:00Z`)
const longDate = computed(() => new Intl.DateTimeFormat(locale.value, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(day))

const hrefOf = (l: StoryLink) => {
  if (l.kind === 'repo') return `https://github.com/${GITHUB_OWNER}/${l.repo}`
  if (l.kind === 'project') return localePath({ name: 'projects-slug', params: { slug: l.slug } })
  return l.href
}
const linkAt = (i: number) => STORY_LINKS[i]!

// The preview: which link, and the box of the line it sits on.
const shown = ref<{ link: StoryLink, rect: DOMRect } | null>(null)
let openTimer = 0
let closeTimer = 0

function anchorOf(e: Event) {
  return (e.target as HTMLElement | null)?.closest<HTMLElement>('a[data-link]') ?? null
}
/** The line box of the link nearest the pointer (a link can wrap onto two lines). */
function boxOf(a: HTMLElement, y?: number) {
  const rects = [...a.getClientRects()]
  if (y === undefined || rects.length < 2) return rects[0] ?? a.getBoundingClientRect()
  return rects.reduce((best, r) => (Math.abs(r.top + r.height / 2 - y) < Math.abs(best.top + best.height / 2 - y) ? r : best))
}
function show(a: HTMLElement, y?: number, wait = 0) {
  window.clearTimeout(closeTimer)
  window.clearTimeout(openTimer)
  const link = STORY_LINKS[Number(a.dataset.link)]
  if (!link) return
  openTimer = window.setTimeout(() => { shown.value = { link, rect: boxOf(a, y) } }, wait)
}
function hide(wait = 0) {
  window.clearTimeout(openTimer)
  window.clearTimeout(closeTimer)
  closeTimer = window.setTimeout(() => { shown.value = null }, wait)
}

let fine = false
onMounted(() => {
  fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const close = () => { if (shown.value) hide() }
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
  window.addEventListener('scroll', close, { passive: true })
  window.addEventListener('keydown', onKey)
  onBeforeUnmount(() => {
    window.removeEventListener('scroll', close)
    window.removeEventListener('keydown', onKey)
    window.clearTimeout(openTimer)
    window.clearTimeout(closeTimer)
  })
})
function onOver(e: PointerEvent) {
  if (!fine || e.pointerType !== 'mouse') return
  const a = anchorOf(e)
  if (a) show(a, e.clientY, 320)
}
function onOut(e: PointerEvent) {
  const a = anchorOf(e)
  if (a && !a.contains(e.relatedTarget as Node | null)) hide(90)
}
function onFocus(e: FocusEvent) {
  const a = anchorOf(e)
  if (a?.matches(':focus-visible')) show(a)
}
function onBlur(e: FocusEvent) {
  if (anchorOf(e)) hide()
}
</script>

<template>
  <article class="story container-x" aria-labelledby="story-headline">
    <header class="masthead">
      <h1 id="story-headline" class="headline">{{ STORY_ARTICLE.headline[lang] }}</h1>
      <p class="dek">{{ STORY_ARTICLE.dek[lang] }}</p>
      <div class="byline">
        <NuxtImg src="/images/pablo-color.jpg" alt="" width="88" height="88" densities="x1 x2" class="avatar" loading="eager" />
        <p class="who"><span class="name">Pablo Diez</span><span class="role">{{ t('story.role') }}</span></p>
        <p class="when tabular">
          <span>{{ t('story.read', { n: minutes }) }}</span>
          <span aria-hidden="true">·</span>
          <time :datetime="STORY_ARTICLE.published">{{ longDate }}</time>
        </p>
      </div>
    </header>

    <div class="text" @pointerover="onOver" @pointerout="onOut" @focusin="onFocus" @focusout="onBlur">
      <section v-for="(c, i) in STORY" :key="i" class="stage" :aria-labelledby="`stage-${i}`">
        <h2 :id="`stage-${i}`" class="sub">{{ c.title[lang] }}</h2>
        <p v-for="(para, j) in pieces[i]" :key="j">
          <template v-for="(run, k) in para" :key="k">
            <template v-if="run.link === undefined">{{ run.text }}</template>
            <NuxtLink v-else-if="linkAt(run.link).kind === 'project'" :to="hrefOf(linkAt(run.link))" class="ref" :data-link="run.link">{{ run.text }}</NuxtLink>
            <a v-else :href="hrefOf(linkAt(run.link))" target="_blank" rel="noopener" class="ref" :data-link="run.link">{{ run.text }}<span class="sr-only"> {{ t('story.newTab') }}</span></a>
          </template>
        </p>
      </section>
      <p class="sign">{{ STORY_SIGN[lang] }}</p>
    </div>

    <StoryPreview :shown="shown" />
  </article>
</template>

<style scoped>
.story { padding-top: clamp(2.5rem, 6vw, 5rem); }
.masthead, .text { max-width: 42rem; margin-inline: auto; }

.headline {
  font-size: clamp(2.25rem, 1.35rem + 3.2vw, 3.75rem);
  font-weight: 740;
  line-height: 1.04;
  letter-spacing: -0.032em;
  text-wrap: balance;
}
.dek { margin-top: 1.25rem; font-size: clamp(1.125rem, 1rem + 0.45vw, 1.375rem); line-height: 1.45; color: var(--color-mute); text-wrap: pretty; }
.byline { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem 1rem; margin-top: 2rem; }
.avatar { width: 2.75rem; height: 2.75rem; flex: none; border-radius: 999px; object-fit: cover; object-position: 50% 22%; background: var(--color-tile); }
.who { display: grid; line-height: 1.3; }
.name { font-weight: 650; }
.role { font-size: 0.9375rem; color: var(--color-mute); }
.when { display: flex; flex-wrap: wrap; gap: 0.25rem 0.5rem; margin-left: auto; font-size: 0.9375rem; color: var(--color-mute); }
@media (max-width: 35rem) {
  .when { width: 100%; margin-left: 3.75rem; }
}

/* The story: one reading column, a discreet subtitle at each stage. */
.text { margin-top: clamp(3rem, 6vw, 4.5rem); }
.stage + .stage { margin-top: clamp(2.75rem, 5vw, 3.75rem); }
.sub { font-size: clamp(1.25rem, 1.1rem + 0.4vw, 1.4375rem); font-weight: 700; line-height: 1.25; letter-spacing: -0.016em; color: var(--color-ink); }
.text p { font-size: clamp(1.0625rem, 1rem + 0.25vw, 1.1875rem); line-height: 1.7; color: var(--color-ink-2); text-wrap: pretty; }
.sub + p { margin-top: 0.875rem; }
.text p + p { margin-top: 1.25rem; }
.sign { margin-top: clamp(2.5rem, 5vw, 3.5rem) !important; font-weight: 700; color: var(--color-ink) !important; }

/* The names it mentions: ink, softly underlined, the line firming up on hover. */
.ref {
  color: var(--color-ink);
  text-decoration: underline;
  text-decoration-color: rgb(238 234 227 / 0.32);
  text-decoration-thickness: 1px;
  text-underline-offset: 0.22em;
  transition: text-decoration-color 0.2s var(--ease-out-quart);
}
.ref:hover, .ref:focus-visible { text-decoration-color: currentColor; }
.ref:focus-visible { outline-offset: 2px; border-radius: 2px; }
</style>
