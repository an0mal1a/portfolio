<script setup lang="ts">
import { ChevronRight } from '@lucide/vue'
import { STAGE_CLIENTS } from '~/content/clients'

/**
 * The stage: Pablo in a warm key light, the promise over his chest, the one
 * action below. Entrance ("Mezcla"): the headline rises word by word, large,
 * in the middle of the screen, then settles into place while the key light
 * comes up on the portrait; lead and actions arrive out of blur, then the nav.
 *
 * The server renders the final state. A pre-paint flag (see pages/index.vue)
 * holds the start pose only when JS runs and motion is allowed, and a CSS
 * failsafe reveals everything if the script never takes over.
 */
const { t, tm, rt } = useI18n()
const localePath = useLocalePath()
const cdn = useCdn()

const lines = computed(() => (tm('hero.lines') as string[]).map(l => rt(l)))
const words = computed(() => lines.value.map(l => l.split(' ')))

// Responsive portrait (the plate), pre-encoded by `npm run plates` into static
// files: IPX keeps no server cache and an AVIF encode this size takes 5-7 s.
// On portrait screens the stage is taller than 16:10, so the cover-cropped
// image renders at ~160vh wide.
const PLATE = '/plates/hero/pablo-hero'
const WIDTHS = [640, 960, 1280, 1600, 2000, 2400] // keep in sync with scripts/build-plates.mjs
const srcset = (ext: 'avif' | 'webp') => WIDTHS.map(w => `${PLATE}-${w}.${ext} ${w}w`).join(', ')
const SIZES = '(max-aspect-ratio: 16/10) 160vh, 100vw'
useHead({
  link: [{ rel: 'preload', as: 'image', type: 'image/avif', imagesrcset: srcset('avif'), imagesizes: SIZES, fetchpriority: 'high', key: 'hero-portrait' }],
})

const hero = ref<HTMLElement | null>(null)
const title = ref<HTMLElement | null>(null)
const light = ref<HTMLElement | null>(null)

const EXPO_OUT = 'cubic-bezier(.16,1,.3,1)'
const EXPO_INOUT = 'cubic-bezier(.87,0,.13,1)'

function entrance(root: HTMLElement) {
  const h1 = title.value
  if (!h1) return
  const anim = (el: Element, kf: Keyframe[], o: KeyframeAnimationOptions) => el.animate(kf, { fill: 'both', ...o })
  const photo = root.querySelector('.stage-photo')
  const nav = document.querySelector('[data-intro-part="nav"]')
  const ins = [...root.querySelectorAll('[data-in]')]
  const spans = [...h1.querySelectorAll('.w > span')]

  // Large in the middle of the screen first, then down into place.
  const r = h1.getBoundingClientRect()
  const lift = window.innerHeight * 0.46 - (r.top + r.height / 2)
  const grow = Math.max(1.06, Math.min(1.45, (window.innerWidth * 0.92) / r.width))
  const settleAt = 1050

  spans.forEach((w, i) => anim(w, [{ transform: 'translateY(118%) rotate(3deg)' }, { transform: 'none' }], { duration: 1100, delay: 150 + i * 75, easing: EXPO_OUT }))
  anim(h1, [{ transform: `translateY(${lift}px) scale(${grow})` }, { transform: 'none' }], { duration: 1300, delay: settleAt, easing: EXPO_INOUT })
  // The portrait rises out of black (opacity and key light together), as in the approved prototype.
  if (photo) anim(photo, [{ opacity: 0, filter: 'brightness(.15)', transform: 'scale(1.06)' }, { opacity: 1, filter: 'brightness(1)', transform: 'none' }], { duration: 1900, delay: settleAt, easing: 'cubic-bezier(.3,0,.2,1)' })
  ins.forEach((el, i) => anim(el, [{ opacity: 0, transform: 'translateY(26px)', filter: 'blur(8px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: 1000, delay: settleAt + 700 + i * 120, easing: EXPO_OUT }))
  if (nav) anim(nav, [{ opacity: 0 }, { opacity: 1 }], { duration: 800, delay: settleAt + 900, easing: 'linear' })
}

onMounted(() => {
  const root = hero.value
  const html = document.documentElement
  // After 2.6 s the CSS failsafe (2.8 s) is about to reveal the stage on its own:
  // a late hydration (slow phone, 4G) must not hide it again to replay the entrance.
  // In that case let the failsafe finish its fade (ends at 3.6 s) before letting go.
  const late = performance.now() >= 2600
  if (root && html.dataset.intro === 'pending' && !late) entrance(root)
  if (late) setTimeout(() => delete html.dataset.intro, Math.max(0, 3600 - performance.now()))
  else delete html.dataset.intro

  // The key light follows a fine pointer a little.
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!root || !light.value || reduced || !window.matchMedia('(pointer: fine)').matches) return
  root.classList.add('is-lit')
  let lx = 50, ly = 30, tx = 50, ty = 30, raf = 0
  const tick = () => {
    lx += (tx - lx) * 0.08
    ly += (ty - ly) * 0.08
    light.value?.style.setProperty('--lx', `${lx}%`)
    light.value?.style.setProperty('--ly', `${ly}%`)
    raf = Math.abs(tx - lx) + Math.abs(ty - ly) > 0.05 ? requestAnimationFrame(tick) : 0
  }
  root.addEventListener('pointermove', (e) => {
    const b = root.getBoundingClientRect()
    tx = 50 + ((e.clientX - b.left) / b.width - 0.5) * 30
    ty = 30 + ((e.clientY - b.top) / b.height - 0.5) * 20
    if (!raf) raf = requestAnimationFrame(tick)
  }, { passive: true })
})
</script>

<template>
  <section ref="hero" class="stage" aria-labelledby="hero-title">
    <picture class="stage-photo">
      <source type="image/avif" :srcset="srcset('avif')" :sizes="SIZES">
      <source type="image/webp" :srcset="srcset('webp')" :sizes="SIZES">
      <img
        :src="`${PLATE}-1600.jpg`"
        :alt="t('hero.portraitAlt')"
        width="2400"
        height="1500"
        fetchpriority="high"
        decoding="async"
      >
    </picture>
    <div ref="light" class="stage-light" aria-hidden="true" />

    <div class="stage-copy">
      <!-- The words are split for the entrance, so assistive tech reads the label; the
           text itself is in the DOM once, which is what search engines index. -->
      <h1 id="hero-title" ref="title" class="stage-title" :aria-label="t('hero.title')">
        <template v-for="(line, li) in words" :key="li"><span class="line"><template v-for="(word, wi) in line" :key="wi"><span class="w"><span>{{ word }}</span></span>{{ wi < line.length - 1 ? ' ' : '' }}</template></span>{{ li < words.length - 1 ? ' ' : '' }}</template>
      </h1>
      <p class="stage-lead" data-in>{{ t('hero.lead') }}</p>
      <div class="stage-actions" data-in>
        <UiButton :to="localePath('contact')" size="lg" class="stage-cta">{{ t('cta.primary') }}</UiButton>
        <NuxtLink :to="`${localePath('index')}#proyectos`" class="stage-more">
          {{ t('cta.projects') }} <ChevronRight aria-hidden="true" />
        </NuxtLink>
      </div>
      <div class="stage-clients" data-in>
        <p id="stage-clients-title" class="clients-title">{{ t('hero.clients') }}</p>
        <ul class="clients-row" aria-labelledby="stage-clients-title">
          <li v-for="c in STAGE_CLIENTS" :key="c.slug">
            <NuxtLink :to="localePath({ name: 'projects-slug', params: { slug: c.slug } })" class="client" :aria-label="t('hero.clientCase', { name: c.name })">
              <img :src="cdn(c.logo.src)" alt="" :width="c.logo.width" :height="c.logo.height" :style="{ '--k': c.scale }" decoding="async">
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stage {
  position: relative;
  isolation: isolate;
  display: grid;
  align-items: end;
  min-height: max(100svh, 40rem);
  overflow: hidden;
}
.stage-photo { position: absolute; inset: 0; z-index: -2; }
.stage-photo img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 0%; }
/* The chest falls into the ground under the headline. */
.stage-photo::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, transparent 44%, rgb(12 11 10 / 0.5) 66%, var(--color-ground) 97%);
}
.stage-light {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: radial-gradient(34rem circle at var(--lx, 50%) var(--ly, 30%), rgb(255 196 150 / 0.09), transparent 70%);
  mix-blend-mode: screen;
  opacity: 0;
  transition: opacity 0.8s;
}
.is-lit .stage-light { opacity: 1; }

.stage-copy {
  padding: 0 var(--gutter) clamp(3.5rem, 8.5svh, 6rem);
  text-align: center;
}
/*
 * Type follows the smaller of width and height, so wide but short screens
 * (a 2K monitor at 125-150% scaling, laptops) keep the face clear of the
 * headline. Caps follow the approved hybrid prototype (headline 88px).
 */
.stage-title {
  margin-inline: auto;
  max-width: 24ch;
  font-size: clamp(2.75rem, min(6.37vw, 10.2svh), 5.5rem);
  font-weight: 720;
  line-height: 0.9;
  letter-spacing: -0.032em;
  transform-origin: 50% 50%;
}
.line { display: block; }
.w { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.12em; margin-bottom: -0.12em; }
.w > span { display: inline-block; }
.stage-lead {
  margin: clamp(0.75rem, 1.4svh, 1.25rem) auto 0;
  max-width: 78ch;
  font-size: clamp(1.0625rem, min(1.7vw, 2.7svh), 1.375rem);
  line-height: 1.4;
  color: rgb(238 234 227 / 0.9);
}
.stage-actions {
  margin-top: clamp(1.5rem, 3.8svh, 2.5rem);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.875rem clamp(1.5rem, 2.2vw, 2.25rem);
}
.stage-cta {
  height: clamp(3.25rem, min(4.54vw, 7.3svh), 3.75rem);
  padding-inline: clamp(1.75rem, 3.2vw, 2.5rem);
  font-size: clamp(1.0625rem, min(1.79vw, 2.9svh), 1.25rem);
}
.stage-more {
  display: inline-flex;
  align-items: center;
  gap: 0.3em;
  font-size: clamp(1.0625rem, min(1.79vw, 2.9svh), 1.25rem);
  font-weight: 600;
  color: var(--color-ink-2);
  text-decoration: none;
  transition: color 0.2s var(--ease-out-quart);
}
.stage-more:hover { color: var(--color-ink); }
.stage-more svg { width: 1em; height: 1em; transition: transform 0.25s var(--ease-out-expo); }
.stage-more:hover svg { transform: translateX(3px); }

/*
 * Who the work was for, as quiet as a colophon: a short title and the clients' marks,
 * each leading to its case. On phones a ruled foot with the title above.
 */
.stage-clients {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem clamp(1.25rem, 2vw, 1.75rem);
  margin: clamp(1.5rem, 3.6svh, 2.25rem) auto 0;
  color: var(--color-mute);
}
.clients-title { font-size: clamp(0.875rem, min(1.2vw, 1.9svh), 0.9375rem); }
.clients-row { display: flex; align-items: center; gap: clamp(1.5rem, 2.6vw, 2.5rem); }
.client { display: block; padding: 0.5rem 0.25rem; margin: -0.5rem -0.25rem; opacity: 0.62; transition: opacity 0.25s var(--ease-out-quart); }
.client:hover, .client:focus-visible { opacity: 1; }
.client img { width: auto; height: calc(clamp(1.5rem, 3.1svh, 1.875rem) * var(--k)); }

@media (max-width: 40rem) {
  .stage-title { max-width: 12ch; }
  .stage-lead { max-width: 34ch; }
  /* The foot takes the room the empty bottom padding had, so the face stays clear. */
  .stage-copy { padding-bottom: 1.5rem; }
  .stage-actions { margin-top: 1.25rem; gap: 0.625rem; }
  .stage-clients { flex-direction: column; margin-top: 1.25rem; padding-top: 1rem; border-top: 1px solid var(--color-line); }
  .clients-row { gap: 1.75rem; }
  .client { opacity: 0.78; }
  .client img { height: calc(1.5rem * var(--k)); }
}
/* Short phones: the marks alone, or the headline would climb onto the chin. */
@media (max-width: 40rem) and (max-height: 45rem) {
  .clients-title { display: none; }
  .stage-clients { margin-top: 0.875rem; padding-top: 0.875rem; }
  .stage-copy { padding-bottom: 1.125rem; }
}
</style>

<style>
/* Start pose, held only while the entrance is pending (set before first paint). */
html[data-intro="pending"] .stage-photo { opacity: 0; filter: brightness(0.15); transform: scale(1.06); animation: intro-failsafe 0.8s 2.8s forwards; }
html[data-intro="pending"] .stage-title .w > span { transform: translateY(118%); animation: intro-failsafe 0.8s 2.8s forwards; }
html[data-intro="pending"] .stage [data-in],
html[data-intro="pending"] [data-intro-part="nav"] { opacity: 0; animation: intro-failsafe 0.8s 2.8s forwards; }
@keyframes intro-failsafe { to { opacity: 1; filter: none; transform: none; } }
</style>
