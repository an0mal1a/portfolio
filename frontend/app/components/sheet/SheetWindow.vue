<script setup lang="ts">
import { Lock } from '@lucide/vue'

/**
 * A browser window with real work inside: the still of a shipped product under a
 * bar with its address and whether it is live. On a fine pointer the recording
 * itself plays while the pointer rests on the window's host (the closest
 * `[data-window-host]`, or the window): it is fetched on the first hover, never
 * before. Phones, keyboards and reduced motion keep the still. A parent that
 * drives its own recording passes it in the default slot instead.
 */
const props = withDefaults(defineProps<{
  /** Recording name in /public/media (`<name>.jpg`, `.av1.mp4`, `.mp4`). */
  media: string
  /** The address shown in the bar, or the product's name when it has no public one. */
  label: string
  /** Live state beside the address ("En producción"): a tally dot, as live data. */
  status?: string
  lock?: boolean
}>(), { status: undefined, lock: true })

const slots = useSlots()
const cdn = useCdn()
const root = ref<HTMLElement | null>(null)
const video = ref<HTMLVideoElement | null>(null)
const armed = ref(false)
const playing = ref(false)

onMounted(() => {
  const el = root.value
  if (!el || slots.default) return
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const host = el.closest<HTMLElement>('[data-window-host]') ?? el
  const enter = async () => {
    armed.value = true
    await nextTick()
    video.value?.play().catch(() => {})
  }
  const leave = () => { video.value?.pause() }
  host.addEventListener('pointerenter', enter)
  host.addEventListener('pointerleave', leave)
  onBeforeUnmount(() => {
    host.removeEventListener('pointerenter', enter)
    host.removeEventListener('pointerleave', leave)
  })
})
</script>

<template>
  <div ref="root" class="window">
    <div class="bar">
      <span class="address"><Lock v-if="props.lock" aria-hidden="true" />{{ props.label }}</span>
      <span v-if="props.status" class="status"><i aria-hidden="true" />{{ props.status }}</span>
    </div>
    <div class="view">
      <slot />
      <template v-if="!$slots.default">
      <img :src="cdn(`/media/${props.media}.jpg`)" alt="" width="1280" height="800" loading="lazy" decoding="async">
      <video
        v-if="armed"
        ref="video"
        :class="{ on: playing }"
        muted
        loop
        playsinline
        preload="auto"
        aria-hidden="true"
        width="1280"
        height="800"
        @playing="playing = true"
      >
        <source :src="cdn(`/media/${props.media}.av1.mp4`)" type="video/mp4; codecs=av01.0.05M.08">
        <source :src="cdn(`/media/${props.media}.mp4`)" type="video/mp4">
      </video>
      </template>
    </div>
  </div>
</template>

<style scoped>
.window {
  overflow: hidden;
  border-radius: var(--radius-screen);
  background: var(--color-screen-paper, #f4f3f0);
  box-shadow: 0 0 0 1px rgb(238 234 227 / 0.08), 0 30px 60px -30px rgb(0 0 0 / 0.9);
}
.bar {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  height: 2.125rem;
  padding: 0 0.625rem;
  background: #1b1916;
  border-bottom: 1px solid rgb(238 234 227 / 0.06);
}
.address {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  min-width: 0;
  height: 1.375rem;
  padding: 0 0.625rem;
  border-radius: 999px;
  background: rgb(238 234 227 / 0.07);
  font-size: 0.75rem;
  color: var(--color-ink-2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.address svg { width: 0.75rem; height: 0.75rem; flex: none; color: var(--color-mute); }
.status { margin-left: auto; display: inline-flex; align-items: center; gap: 0.4375rem; font-size: 0.75rem; color: var(--color-mute); white-space: nowrap; }
.status i { width: 0.375rem; height: 0.375rem; border-radius: 999px; background: var(--color-tally); }
.view { position: relative; aspect-ratio: 16 / 10; }
.view > :deep(*) { position: absolute; inset: 0; width: 100%; height: 100%; }
.view img, .view video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 0; }
.view video { opacity: 0; transition: opacity 0.4s var(--ease-out-quart); }
.view video.on { opacity: 1; }
</style>
