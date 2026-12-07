<script setup lang="ts">
import { STORY, STORY_ARTICLE, STORY_SIGN, type StoryChapter } from '~/content/story'
import type { TagTone } from '~/utils/sheet'

/**
 * The owner's story whole, as a printer's proof laid on the dark stage: one Warm
 * Paper sheet with crop marks on the black around it, set as a long read. Each
 * chapter's margin is its fact rail (age or year, tag, what it left behind) and
 * stays beside the text while that chapter is read; pull quotes (the owner's own
 * sentences, repeated from the text and hidden from assistive tech) and the
 * windows of shipped work run to the sheet's right edge. Nothing animates.
 */
const { t, locale } = useI18n()
const lang = computed(() => (locale.value === 'en' ? 'en' as const : 'es' as const))
const markOf = (c: StoryChapter) => (typeof c.mark === 'string' ? c.mark : c.mark[lang.value])
// Tally is kept for the live dots and the contact action here: the "now" tag reads in outline.
const toneOf = (tone: TagTone): TagTone => (tone === 'tally' ? 'line' : tone)

const words = computed(() => STORY.flatMap(c => c.body[lang.value]).join(' ').split(/\s+/).length)
const minutes = computed(() => Math.max(1, Math.round(words.value / 220)))
const day = new Date(`${STORY_ARTICLE.published}T12:00:00Z`)
const longDate = computed(() => new Intl.DateTimeFormat(locale.value, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(day))
const shortDate = computed(() => new Intl.DateTimeFormat(locale.value, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(day).replace('.', ''))
</script>

<template>
  <div class="container-x stage">
    <div class="proof crop-marks">
      <article class="paper" aria-labelledby="story-headline">
        <header class="masthead">
          <p class="slug"><span class="rule" aria-hidden="true" /><span class="spec-label">Ibiza · {{ shortDate }}</span></p>
          <h1 id="story-headline" class="headline">{{ STORY_ARTICLE.headline[lang] }}</h1>
          <p class="dek">{{ STORY_ARTICLE.dek[lang] }}</p>
          <div class="byline">
            <NuxtImg src="/images/pablo-color.jpg" alt="" width="96" height="96" densities="x1 x2" class="avatar" loading="eager" />
            <p class="who"><span class="name">Pablo Diez</span><span class="role">{{ t('story.role') }}</span></p>
            <p class="when tabular">
              <span>{{ t('story.read', { n: minutes }) }}</span>
              <time :datetime="STORY_ARTICLE.published">{{ longDate }}</time>
            </p>
          </div>
        </header>

        <section v-for="(c, i) in STORY" :key="markOf(c)" class="chapter" :aria-labelledby="`chapter-${i}`" :data-window-host="c.window ? '' : undefined">
          <h2 :id="`chapter-${i}`" class="chapter-title">{{ c.title[lang] }}</h2>
          <div class="text">
            <template v-for="(para, j) in c.body[lang]" :key="j">
              <p :class="{ lede: i === 0 && j === 0 }">{{ para }}</p>
              <p v-if="c.quote && c.quote.after === j" class="pull" aria-hidden="true">{{ c.quote[lang] }}</p>
            </template>
            <figure v-if="c.window" class="plate">
              <SheetWindow :media="c.window.media" :label="c.window.label" :status="c.window.status[lang]" />
              <figcaption v-if="c.window.caption">{{ c.window.caption[lang] }}</figcaption>
            </figure>
          </div>
          <div class="rail">
            <div class="rail-in">
              <div class="rail-head">
                <p class="mark tabular">{{ markOf(c) }}<span v-if="c.unit" class="unit">{{ c.unit[lang] }}</span></p>
                <SheetReg :tag="c.tag[lang]" :tone="toneOf(c.tone)" />
              </div>
              <SheetSpec class="facts" :rows="c.spec[lang]" stack />
            </div>
          </div>
        </section>

        <footer class="close">
          <p class="sign">{{ STORY_SIGN[lang] }}</p>
          <SheetColophon class="colophon" />
        </footer>
      </article>
    </div>
  </div>
</template>

<style scoped>
.stage { padding-top: clamp(1.5rem, 3vw, 3rem); }

/* The sheet: Warm Paper with film-black type. Re-pointing the theme's colours here
   re-inks everything inside it (tags, spec rows, rules) for paper. */
.paper {
  --color-ink: #0c0b0a;
  --color-ink-2: #3b3631;
  --color-mute: #665f56;
  --color-faint: #a39b8f;
  --color-line: rgb(12 11 10 / 0.14);
  --color-line-strong: rgb(12 11 10 / 0.32);
  --color-ink-wash: rgb(12 11 10 / 0.06);
  --rail: clamp(10.5rem, 15vw, 13.5rem);
  --col-gap: clamp(2rem, 4vw, 4.5rem);
  --pad: clamp(1.25rem, 5vw, 5.5rem);
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  padding: clamp(1.5rem, 4vw, 4.5rem) var(--pad) clamp(2rem, 4vw, 4rem);
  background: var(--color-paper);
  color: var(--color-ink);
  box-shadow: 0 40px 80px -40px rgb(0 0 0 / 0.9);
}
/* The windows keep the stage's colours: they are screens set on the paper. */
.paper :deep(.window) {
  --color-ink: #eeeae3;
  --color-ink-2: #cfc9bf;
  --color-mute: #8a847b;
  box-shadow: 0 0 0 1px rgb(12 11 10 / 0.12), 0 30px 60px -32px rgb(12 11 10 / 0.5);
}
/* A paper tag on paper gets an edge so it still reads as a slip. */
.paper :deep(.tag-paper) { box-shadow: inset 0 0 0 1px var(--color-line-strong); }
.paper ::selection { background: var(--color-ink); color: var(--color-paper); }

/* Phones: the sheet takes almost all the width, a strip of stage still showing at each side. */
@media (max-width: 40rem) {
  .proof { margin-inline: calc(0.5rem - var(--gutter)); }
  .paper { --pad: 1rem; }
  .byline .when { width: calc(100% - 4rem); margin-left: 4rem; }
}

.masthead { display: grid; min-width: 0; }
/* The proof's slug: a rule to the dateline, the way the register lines end. */
.slug { display: flex; align-items: center; gap: 0.75rem; }
.slug .rule { flex: 1; height: 1px; background: var(--color-line-strong); }
.slug .spec-label { white-space: nowrap; }
.headline {
  margin-top: clamp(1.75rem, 4vw, 3.25rem);
  max-width: 19ch;
  font-size: clamp(2.375rem, 1.1rem + 5vw, 5.25rem);
  font-weight: 760;
  line-height: 0.98;
  letter-spacing: -0.038em;
  text-wrap: balance;
}
.dek {
  margin-top: clamp(1.25rem, 2.5vw, 2rem);
  max-width: 50ch;
  font-size: clamp(1.125rem, 0.98rem + 0.55vw, 1.4375rem);
  line-height: 1.45;
  color: var(--color-ink-2);
  text-wrap: pretty;
}
.byline {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1rem;
  margin-top: clamp(1.75rem, 3.5vw, 2.75rem);
  padding: 1rem 0;
  border-block: 1px solid var(--color-line-strong);
}
.avatar { width: 3rem; height: 3rem; flex: none; border-radius: 999px; object-fit: cover; object-position: 50% 22%; background: var(--color-line); }
.who { display: grid; line-height: 1.3; }
.name { font-weight: 650; }
.role { font-size: 0.9375rem; color: var(--color-mute); }
.when { display: flex; flex-wrap: wrap; gap: 0.25rem 1.25rem; margin-left: auto; font-size: 0.9375rem; color: var(--color-mute); }

/* Chapters. On phones: the mark and tag, the title, the text, then the facts. */
.chapter { display: grid; grid-template-columns: minmax(0, 1fr); padding-top: clamp(3rem, 7vw, 5.5rem); }
.chapter + .chapter { margin-top: clamp(3rem, 7vw, 5.5rem); border-top: 1px solid var(--color-line); }
.rail, .rail-in { display: contents; }
.rail-head { order: -1; display: flex; align-items: center; gap: 1rem; margin-bottom: 1.25rem; }
.rail-head :deep(.reg) { flex: 1; }
.facts { order: 3; margin-top: 2rem; }
.mark { display: flex; align-items: baseline; gap: 0.5rem; font-size: clamp(2.5rem, 1.6rem + 3vw, 4.5rem); font-weight: 740; line-height: 0.9; letter-spacing: -0.04em; }
.unit { font-size: 0.9375rem; font-weight: 600; letter-spacing: 0; color: var(--color-mute); }

.chapter-title { font-size: clamp(1.5rem, 1.2rem + 1.1vw, 2.125rem); font-weight: 720; line-height: 1.12; letter-spacing: -0.024em; text-wrap: balance; }
.text { display: grid; gap: 1.25rem; margin-top: 1rem; min-width: 0; }
.text > p { max-width: 38rem; font-size: clamp(1.0625rem, 1rem + 0.2vw, 1.1875rem); line-height: 1.7; color: var(--color-ink-2); text-wrap: pretty; }

/* The drop cap opens the story. */
.lede::first-letter {
  float: left;
  margin: 0.08em 0.14em 0 -0.02em;
  font-size: 4.6em;
  font-weight: 760;
  line-height: 0.78;
  letter-spacing: -0.02em;
  color: var(--color-ink);
}
@supports (initial-letter: 3) {
  .lede::first-letter { float: none; margin: 0 0.16em 0 0; font-size: inherit; line-height: inherit; initial-letter: 3; }
}

/* Pull quotes: one of the owner's sentences under a full rule, running to the sheet's
   right edge; set lighter than the chapter titles so they read as a voice, not a heading. */
.text > .pull {
  max-width: none;
  margin-block: clamp(1rem, 2.5vw, 2rem) clamp(0.25rem, 1vw, 0.75rem);
  padding-top: 1.125rem;
  border-top: 2px solid var(--color-ink);
  font-size: clamp(1.375rem, 1.1rem + 0.9vw, 2rem);
  font-weight: 480;
  line-height: 1.22;
  letter-spacing: -0.018em;
  color: var(--color-ink);
  text-wrap: balance;
}
.plate { margin-top: clamp(1rem, 2.5vw, 2rem); }
.plate figcaption { margin-top: 0.875rem; max-width: 38rem; font-size: 0.875rem; line-height: 1.45; color: var(--color-mute); }

.close { display: grid; gap: clamp(2.5rem, 5vw, 4rem); margin-top: clamp(3rem, 6vw, 5rem); }
.sign { font-size: clamp(1.75rem, 1.3rem + 1.6vw, 2.75rem); font-weight: 760; letter-spacing: -0.034em; }

/* From 64rem the margin holds each chapter's rail, beside the text and with it as it scrolls. */
@media (min-width: 64rem) {
  .masthead, .chapter, .close { grid-template-columns: var(--rail) minmax(0, 1fr); column-gap: var(--col-gap); }
  .masthead > * { grid-column: 1 / -1; }
  .dek, .byline { grid-column: 2 / -1; }
  .chapter-title, .text { grid-column: 2; }
  .chapter-title { grid-row: 1; }
  .text { grid-row: 2; }
  .rail { display: block; grid-column: 1; grid-row: 1 / span 2; }
  .rail-in { position: sticky; top: calc(var(--header-h) + 1.75rem); display: block; }
  .rail-head { display: grid; gap: 1.25rem; margin: 0; }
  .facts { margin-top: 1.5rem; }
  .sign { grid-column: 2; }
  .colophon { grid-column: 1 / -1; }
}
</style>
