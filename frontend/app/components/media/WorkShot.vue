<script setup lang="ts">
/**
 * The still of a shipped product, set inside a tile. On a fine pointer its
 * recording plays while the pointer rests on the host (the closest
 * `[data-window-host]`, or the still itself): fetched on the first hover, never
 * before. Phones, keyboards and reduced motion keep the still.
 */
const props = defineProps<{
  /** Recording name in /public/media (`<name>.jpg`, `.av1.mp4`, `.mp4`). */
  media: string
}>()

const cdn = useCdn()
const root = ref<HTMLElement | null>(null)
const video = ref<HTMLVideoElement | null>(null)
const armed = ref(false)
const playing = ref(false)

onMounted(() => {
  const el = root.value
  if (!el) return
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
  <div ref="root" class="shot">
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
  </div>
</template>

<style scoped>
.shot {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: var(--color-screen-paper, #f4f3f0);
}
.shot img, .shot video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 0; }
.shot video { opacity: 0; transition: opacity 0.4s var(--ease-out-quart); }
.shot video.on { opacity: 1; }
</style>
