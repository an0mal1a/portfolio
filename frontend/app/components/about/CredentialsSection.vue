<script setup lang="ts">
import type { Component } from 'vue'
import { ArrowUpRight, BadgeCheck, GraduationCap, Landmark, Maximize2, X } from '@lucide/vue'
import type Lenis from 'lenis'
import { CERTIFICATES, ISSUERS, TRAINING, type Credential, type TrainingRow } from '~/content/credentials'
import type { TagTone } from '~/utils/sheet'

/**
 * The training as a compact table (degree, internship, certificates summed up),
 * then the featured certificate large and the rest as cards, newest first, three
 * to a row. Clicking a document opens it whole beside everything it covered and
 * what it left behind; without JavaScript the link opens the image.
 */
const { t, locale } = useI18n()
const { number, date } = useFormat()
const cdn = useCdn()
const lang = computed(() => (locale.value === 'en' ? 'en' as const : 'es' as const))

const ICON: Record<TrainingRow['icon'], Component> = { degree: GraduationCap, internship: Landmark, certificates: BadgeCheck }
const years = CERTIFICATES.map(c => c.date.slice(0, 4)).sort()
const rowName = (r: TrainingRow) => (typeof r.name === 'string' ? r.name : r.name[lang.value].replace('{n}', String(CERTIFICATES.length)))
const rowWhen = (r: TrainingRow) => (r.id === 'certificates' ? `${years[0]}–${years.at(-1)}` : r.when[lang.value])

const [featured, ...rest] = CERTIFICATES as [Credential, ...Credential[]]
const TONE: Record<string, TagTone> = { 'Hack4u': 'ultra', 'Mastermind': 'paper', 'Rustlang en Español': 'oxide' }
const toneOf = (c: Credential): TagTone => TONE[c.issuer] ?? 'line'

const when = (c: Credential) => (c.date.length === 10 ? date(c.date, { month: 'long', year: 'numeric' }) : c.date)
const meta = (c: Credential) => [when(c), c.hours && t('about.credentials.hours', { n: number(c.hours) })].filter(Boolean).join(' · ')
const fullMeta = (c: Credential) => `${c.issuer} · ${meta(c)}`
const src = (c: Credential, w: 800 | 1600) => cdn(`/certificates/${c.doc!.file}-${w}.webp`)
const srcset = (c: Credential) => `${src(c, 800)} 800w, ${src(c, 1600)} ${c.doc!.width}w`

const dialog = ref<HTMLDialogElement | null>(null)
const shown = ref<Credential | null>(null)
const nuxtApp = useNuxtApp() as unknown as { $lenis?: Lenis }
function open(e: MouseEvent, c: Credential) {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return
  e.preventDefault()
  shown.value = c
  nextTick(() => {
    dialog.value?.showModal()
    nuxtApp.$lenis?.stop()
  })
}
const close = () => dialog.value?.close()
const closed = () => nuxtApp.$lenis?.start()
// The dark around the document closes it, like the backdrop.
function backdrop(e: MouseEvent) {
  const el = e.target as HTMLElement
  if (el === e.currentTarget || el.classList.contains('lb-stage')) close()
}
onBeforeUnmount(closed)

// Fine pointers: a card leans towards the pointer and catches its light.
let lean = false
onMounted(() => {
  lean = window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
})
function tilt(e: PointerEvent) {
  if (!lean) return
  const el = e.currentTarget as HTMLElement
  const r = el.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width
  const y = (e.clientY - r.top) / r.height
  el.style.setProperty('--rx', `${((0.5 - y) * 6).toFixed(2)}deg`)
  el.style.setProperty('--ry', `${((x - 0.5) * 8).toFixed(2)}deg`)
  el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`)
  el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`)
}
function untilt(e: PointerEvent) {
  const el = e.currentTarget as HTMLElement
  for (const k of ['--rx', '--ry']) el.style.removeProperty(k)
}
</script>

<template>
  <section id="certificados" class="credentials container-x" aria-labelledby="credentials-title">
    <div class="head">
      <h2 id="credentials-title" v-reveal class="h-section max-w-[14ch]">{{ t('about.credentials.title') }}</h2>
      <p v-reveal="1" class="max-w-[46ch] text-ink-2">{{ t('about.credentials.lead') }}</p>
    </div>

    <table class="training crop-marks">
      <caption class="sr-only">{{ t('about.credentials.training') }}</caption>
      <thead class="sr-only">
        <tr>
          <td />
          <th scope="col">{{ t('about.credentials.cols.what') }}</th>
          <th scope="col">{{ t('about.credentials.cols.where') }}</th>
          <th scope="col">{{ t('about.credentials.cols.when') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="r in TRAINING" :key="r.id">
          <td class="t-icon"><component :is="ICON[r.icon]" :stroke-width="1.5" aria-hidden="true" /></td>
          <th scope="row" class="t-what">
            <span class="t-name" :lang="typeof r.name === 'string' ? 'es' : undefined">{{ rowName(r) }}</span>
            <span class="t-detail">{{ r.detail[lang] }}</span>
          </th>
          <td class="t-where">
            <template v-if="r.id === 'certificates'">
              <span class="sr-only">{{ r.where[lang] }}</span>
              <span class="marks" aria-hidden="true">
                <img v-for="i in ISSUERS" :key="i.name" :src="cdn(i.logo.src)" alt="" :width="i.logo.width" :height="i.logo.height" :style="{ '--k': i.scale }" loading="lazy" decoding="async">
              </span>
            </template>
            <template v-else>{{ r.where[lang] }}</template>
          </td>
          <td class="t-when"><span class="tag tag-line tabular">{{ rowWhen(r) }}</span></td>
        </tr>
      </tbody>
    </table>

    <article class="item large lead-doc">
      <a v-if="featured.doc" :href="src(featured, 1600)" class="doc" :class="{ wide: featured.doc.width / featured.doc.height > 1.45 }" :aria-label="t('about.credentials.open', { name: featured.name })" @click="open($event, featured)">
        <img :src="src(featured, 800)" :srcset="srcset(featured)" sizes="(min-width: 64rem) 58vw, 92vw" :width="featured.doc.width" :height="featured.doc.height" alt="" loading="lazy" decoding="async">
        <span class="zoom" aria-hidden="true"><Maximize2 /></span>
      </a>
      <div class="text">
        <SheetReg :tag="featured.issuer" :tone="toneOf(featured)" :meta="featured.date.slice(0, 4)" />
        <h3 class="name" lang="es">{{ featured.name }}</h3>
        <p class="meta tabular">{{ meta(featured) }}</p>
        <p class="what">{{ featured.what[lang] }}</p>
        <p class="note">{{ featured.note[lang] }}</p>
        <a v-if="featured.verify" :href="featured.verify" target="_blank" rel="noopener" class="link-more verify" :aria-label="t('about.credentials.verifyOf', { name: featured.name })">
          {{ t('about.credentials.verify') }} <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </article>

    <!-- The rest, newest first: three to a row, each one opens whole with its full text. -->
    <ul class="cards">
      <li v-for="c in rest" :key="c.id" class="card" @pointermove="tilt" @pointerleave="untilt">
        <a v-if="c.doc" :href="src(c, 1600)" class="doc" :class="{ wide: c.doc.width / c.doc.height > 1.45 }" :aria-label="t('about.credentials.open', { name: c.name })" @click="open($event, c)">
          <img :src="src(c, 800)" :srcset="srcset(c)" sizes="(min-width: 64rem) 30vw, (min-width: 48rem) 46vw, 8rem" :width="c.doc.width" :height="c.doc.height" alt="" loading="lazy" decoding="async">
          <span class="zoom" aria-hidden="true"><Maximize2 /></span>
        </a>
        <div class="text">
          <SheetReg class="reg" :tag="c.issuer" :tone="toneOf(c)" :meta="c.date.slice(0, 4)" />
          <h3 class="name" lang="es">{{ c.name }}</h3>
          <p class="meta tabular">{{ meta(c) }}</p>
          <p class="note">{{ c.note[lang] }}</p>
          <a v-if="c.verify" :href="c.verify" target="_blank" rel="noopener" class="link-more verify" :aria-label="t('about.credentials.verifyOf', { name: c.name })">
            {{ t('about.credentials.verify') }} <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </li>
    </ul>

    <SheetColophon class="colophon" />

    <dialog ref="dialog" class="lightbox" data-lenis-prevent :aria-label="shown?.name" @click="backdrop" @close="closed">
      <div v-if="shown?.doc" class="lb-stage">
        <button type="button" class="close" :aria-label="t('about.credentials.close')" @click="close"><X aria-hidden="true" /></button>
        <div class="lb">
          <img class="lb-doc" :src="src(shown, 1600)" :width="shown.doc.width" :height="shown.doc.height" :alt="t('about.credentials.docAlt', { name: shown.name, issuer: shown.issuer })">
          <div class="lb-text">
            <p class="name" lang="es">{{ shown.name }}</p>
            <p class="meta tabular">{{ fullMeta(shown) }}</p>
            <p class="what">{{ shown.what[lang] }}</p>
            <p class="note">{{ shown.note[lang] }}</p>
            <a v-if="shown.verify" :href="shown.verify" target="_blank" rel="noopener" class="link-more verify">{{ t('about.credentials.verify') }} <ArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </dialog>
  </section>
</template>

<style scoped>
.credentials { padding-top: var(--section); scroll-margin-top: calc(var(--header-h) - var(--section) + 2rem); }
.head { display: grid; gap: 1.5rem var(--gutter); align-items: end; }
@media (min-width: 64rem) { .head { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }

/* The training, as a compact table: icon, what and its detail, where, when. */
.training { position: relative; width: 100%; margin-top: clamp(2.5rem, 5vw, 4rem); border-collapse: collapse; border-block: 1px solid var(--color-line-strong); }
.training tbody tr + tr { border-top: 1px solid var(--color-line); }
.training th, .training td { padding: 1.75rem 0; text-align: left; vertical-align: top; font-weight: inherit; }
.t-icon { width: 4.25rem; }
.t-icon svg { width: 2.25rem; height: 2.25rem; color: var(--color-ink); }
.t-name { display: block; font-size: clamp(1.0625rem, 0.95rem + 0.4vw, 1.25rem); font-weight: 700; line-height: 1.3; letter-spacing: -0.012em; text-wrap: balance; }
.t-detail { display: block; margin-top: 0.375rem; max-width: 60ch; font-size: 0.9375rem; line-height: 1.5; color: var(--color-mute); }
.t-where { padding-inline: var(--gutter) 1.5rem !important; color: var(--color-ink-2); }
.t-when { white-space: nowrap; text-align: right !important; }
.marks { display: flex; flex-wrap: wrap; align-items: center; gap: 0.625rem 1.25rem; padding-top: 0.25rem; opacity: 0.8; }
.marks img { width: auto; height: calc(1.125rem * var(--k)); }
@media (min-width: 64rem) {
  .t-what { width: 52%; }
}
@media (max-width: 47.99rem) {
  .training, .training tbody { display: block; }
  .training tbody tr { display: grid; grid-template-columns: 2.5rem minmax(0, 1fr) auto; grid-template-areas: "icon what what" "icon where when"; column-gap: 0.75rem; padding: 1.25rem 0; }
  .training th, .training td { padding: 0; }
  .t-icon { grid-area: icon; width: auto; }
  .t-icon svg { width: 1.5rem; height: 1.5rem; }
  .t-what { grid-area: what; }
  .t-where { grid-area: where; margin-top: 0.75rem; padding: 0 !important; font-size: 0.9375rem; }
  .t-when { grid-area: when; margin-top: 0.75rem; font-size: 0.9375rem; }
}

.name { font-size: clamp(1.375rem, 1.15rem + 0.7vw, 1.75rem); font-weight: 720; line-height: 1.12; letter-spacing: -0.022em; text-wrap: balance; }
.meta { margin-top: 0.5rem; font-size: 0.9375rem; color: var(--color-mute); }
.what { margin-top: 1rem; max-width: 60ch; color: var(--color-ink-2); }
.note { margin-top: 1rem; max-width: 54ch; font-size: 1.125rem; font-weight: 600; line-height: 1.45; letter-spacing: -0.008em; text-wrap: pretty; color: var(--color-ink); }
.verify { margin-top: 1.25rem; }
.colophon { margin-top: clamp(4rem, 8vw, 6rem); }

.lead-doc { margin-top: clamp(3.5rem, 7vw, 5.5rem); }
.item { display: grid; gap: 1.5rem; align-content: start; }
@media (min-width: 64rem) {
  .item.large { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: clamp(2rem, 4vw, 4rem); align-items: center; }
  .item.large .name { font-size: clamp(2rem, 1rem + 2.2vw, 3rem); letter-spacing: -0.032em; line-height: 1.02; }
}

/* The cards: the document flush on top, lit from above; the text below it. */
.cards { margin-top: clamp(3.5rem, 7vw, 5.5rem); display: grid; gap: 0.875rem; }
@media (min-width: 48rem) { .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.25rem; } }
@media (min-width: 64rem) { .cards { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(1.25rem, 2vw, 1.75rem); } }
.card {
  position: relative;
  display: grid;
  grid-template-rows: auto 1fr;
  overflow: hidden;
  border-radius: var(--radius-screen);
  background: var(--color-raise);
  box-shadow: 0 1px 0 rgb(238 234 227 / 0.08) inset, 0 30px 60px -32px rgb(0 0 0 / 0.9);
  transform: perspective(1100px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition: transform 0.9s var(--ease-out-expo), background-color 0.3s var(--ease-out-quart);
}
/* The light it catches from the pointer. */
.card::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: radial-gradient(28rem circle at var(--mx, 50%) var(--my, 0%), rgb(238 234 227 / 0.07), transparent 60%);
  opacity: 0;
  transition: opacity 0.5s var(--ease-out-quart);
  pointer-events: none;
}
@media (hover: hover) and (pointer: fine) {
  .card:hover { background: var(--color-raise-2); transition: transform 0.25s var(--ease-out-quart), background-color 0.3s var(--ease-out-quart); }
  .card:hover::after { opacity: 1; }
}
.card .doc { aspect-ratio: 16 / 10; border-radius: 0; box-shadow: none; }
.card .text { display: flex; flex-direction: column; padding: 1.25rem 1.375rem 1.375rem; }
.card .reg { margin-bottom: 1rem; }
.lead-doc .text :deep(.reg) { margin-bottom: 1.25rem; }
.card .name { max-width: none; font-size: 1.1875rem; font-weight: 700; line-height: 1.22; letter-spacing: -0.015em; }
.card .meta { margin-top: 0.375rem; font-size: 0.875rem; }
.card .note {
  display: -webkit-box;
  margin-top: 0.875rem;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  font-size: 0.9375rem;
  font-weight: 500;
  line-height: 1.5;
  letter-spacing: 0;
  color: var(--color-ink-2);
}
.card .verify { margin-top: auto; padding-top: 1.125rem; align-self: flex-start; }
/* Phones: compact rows, the document as a thumbnail beside the name. */
@media (max-width: 47.99rem) {
  .card { grid-template-columns: 6.5rem minmax(0, 1fr); grid-template-rows: none; grid-template-areas: "reg reg" "doc name" "doc meta" "note note" "verify verify"; column-gap: 1rem; padding: 1rem; }
  .card .text { display: contents; }
  .card .reg { grid-area: reg; margin-bottom: 1rem; }
  .card .doc { grid-area: doc; align-self: start; aspect-ratio: 10 / 7; border-radius: calc(var(--radius-screen) * 0.45); }
  .card .zoom { display: none; }
  .card .name { grid-area: name; align-self: end; font-size: 1.0625rem; }
  .card .meta { grid-area: meta; align-self: start; font-size: 0.8125rem; }
  .card .note { grid-area: note; margin-top: 0.875rem; }
  .card .verify { grid-area: verify; padding-top: 0.75rem; }
}

/* The document, lit on the stage. 10:7 sits between the issuers' 3:2 and A4. */
.doc {
  position: relative;
  display: block;
  aspect-ratio: 10 / 7;
  overflow: hidden;
  border-radius: var(--radius-screen);
  background: var(--color-raise);
  box-shadow: 0 1px 0 rgb(238 234 227 / 0.1) inset, 0 36px 70px -24px rgb(0 0 0 / 0.85);
}
.doc img { width: 100%; height: 100%; object-fit: cover; filter: brightness(0.86); transition: filter 0.5s var(--ease-out-quart), transform 1.1s var(--ease-out-expo); }
/* Hack4u's 3:2 documents are black to the edge: shown whole, the bars disappear. */
.doc.wide { background: #020403; }
.doc.wide img { object-fit: contain; }
.doc:hover img, .doc:focus-visible img { filter: none; transform: scale(1.015); }
.zoom {
  position: absolute;
  right: 0.875rem;
  bottom: 0.875rem;
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 999px;
  background: var(--color-ink);
  color: var(--color-ground);
  opacity: 0;
  transform: scale(0.85);
  transition: opacity 0.25s var(--ease-out-quart), transform 0.5s var(--ease-out-expo);
}
.zoom svg { width: 1.125rem; height: 1.125rem; }
.doc:hover .zoom, .doc:focus-visible .zoom { opacity: 1; transform: none; }
@media (hover: none) { .zoom { opacity: 1; transform: none; } }

.lightbox {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: var(--color-ink);
  overflow-y: auto;
  overscroll-behavior: contain;
}
.lightbox::backdrop { background: rgb(12 11 10 / 0.985); }
.lightbox[open]::backdrop { animation: dim 0.35s var(--ease-out-quart); }
.lb-stage { display: grid; place-items: center; min-height: 100%; padding: 4.75rem var(--gutter) 2.5rem; }
.lb { display: grid; gap: 1.75rem; width: min(100%, 84rem); animation: rise 0.6s var(--ease-out-expo); }
.lb-doc { display: block; width: 100%; height: auto; border-radius: var(--radius-screen); box-shadow: 0 1px 0 rgb(238 234 227 / 0.1) inset, 0 36px 70px -24px rgb(0 0 0 / 0.85); }
.lb-text .name { font-size: clamp(1.375rem, 1.15rem + 0.7vw, 1.75rem); }
.lb-text .what { margin-top: 1.25rem; }
@media (min-width: 64rem) {
  .lb { grid-template-columns: minmax(0, 2fr) minmax(18rem, 1fr); align-items: center; gap: clamp(2rem, 3.5vw, 3.5rem); width: min(100%, 84rem, (100svh - 7rem) * 2.1); }
}
.close {
  position: fixed;
  z-index: 1;
  top: 1rem;
  right: var(--gutter);
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 999px;
  background: rgb(238 234 227 / 0.08);
  transition: background-color 0.2s var(--ease-out-quart);
}
.close:hover { background: rgb(238 234 227 / 0.16); }
.close svg { width: 1.25rem; height: 1.25rem; }
@keyframes rise { from { opacity: 0; transform: translateY(1.5rem) scale(0.98); } }
@keyframes dim { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .doc img, .zoom, .card, .card::after { transition: none; }
  .lb, .lightbox[open]::backdrop { animation: none; }
}
</style>
