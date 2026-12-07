<script setup lang="ts">
import { BookOpen, FolderGit2, Globe, Star } from '@lucide/vue'
import type { ProjectSummary, Repo, ReposPayload } from '#shared/types/api'
import { GITHUB_OWNER, type StoryLink } from '~/content/story-links'

/**
 * Where a link in the story goes, previewed in a small graphite card under it
 * (above it when there is no room below). A repository shows its live GitHub data,
 * a project its case study's image and tagline, anything else one plain line.
 * Read only when first needed, then kept. Decorative for assistive tech: the
 * link's own text already says where it goes.
 */
const props = defineProps<{ shown: { link: StoryLink, rect: DOMRect } | null }>()

const { t, locale } = useI18n()
const { number } = useFormat()
const cdn = useCdn()

const repos = useState<Repo[] | null>('story-repos', () => null)
const projects = useState<Record<string, ProjectSummary[]>>('story-projects', () => ({}))
let loadingRepos = false
const loadingProjects = new Set<string>()

watch(() => props.shown?.link, async (link) => {
  if (!link) return
  if (link.kind === 'repo' && !repos.value && !loadingRepos) {
    loadingRepos = true
    repos.value = await $fetch<ReposPayload>('/api/github/repos').then(r => r.repos).catch(() => [])
    loadingRepos = false
  }
  const l = locale.value
  if (link.kind === 'project' && !projects.value[l] && !loadingProjects.has(l)) {
    loadingProjects.add(l)
    const list = await $fetch<ProjectSummary[]>('/api/projects', { query: { locale: l } }).catch(() => [])
    projects.value = { ...projects.value, [l]: list }
    loadingProjects.delete(l)
  }
})

const lang = computed(() => (locale.value === 'en' ? 'en' as const : 'es' as const))
/** The last link shown: the card keeps it while it fades out. */
const view = shallowRef<StoryLink | null>(null)
watch(() => props.shown?.link, (l) => { if (l) view.value = l })
const repo = computed(() => {
  const l = view.value
  if (l?.kind !== 'repo') return null
  return repos.value?.find(r => r.full_name === `${GITHUB_OWNER}/${l.repo}`) ?? null
})
const project = computed(() => {
  const l = view.value
  if (l?.kind !== 'project') return null
  return projects.value[locale.value]?.find(p => p.slug === l.slug) ?? null
})
const imageOf = (src: string | null) => (!src ? null : isCloudinary(src) ? cloudinaryUrl(src, 640) : cdn(src))
const hostOf = (href: string) => {
  const u = new URL(href)
  return `${u.host.replace(/^www\./, '')}${u.host.includes('youtube') ? u.pathname : ''}`
}

// Under the link, centred on it and kept inside the window; above it when there is no room below.
const card = ref<HTMLElement | null>(null)
const place = ref<{ x: number, y: number, above: boolean } | null>(null)
watch(() => props.shown, async (s) => {
  if (!s) return
  await nextTick()
  const w = card.value?.offsetWidth ?? 320
  const h = card.value?.offsetHeight ?? 160
  const margin = 16
  const above = s.rect.bottom + 12 + h > window.innerHeight - margin && s.rect.top - 12 - h > margin
  const x = Math.min(Math.max(margin, s.rect.left + s.rect.width / 2 - w / 2), window.innerWidth - w - margin)
  place.value = { x, y: above ? s.rect.top - 12 - h : s.rect.bottom + 12, above }
}, { flush: 'post' })
// The card grows as live data arrives: keep it on the right side of the link.
watch([repo, project], async () => {
  if (props.shown && place.value?.above) {
    await nextTick()
    const h = card.value?.offsetHeight ?? 0
    place.value = { ...place.value, y: props.shown.rect.top - 12 - h }
  }
})
</script>

<template>
  <div
    ref="card"
    class="preview"
    :class="{ on: !!shown && !!place, above: place?.above }"
    :style="place ? { transform: `translate3d(${place.x}px, ${place.y}px, 0)` } : undefined"
    aria-hidden="true"
  >
    <template v-if="view?.kind === 'repo'">
      <p class="title">{{ repo?.display_name ?? view.repo }}</p>
      <p class="host"><FolderGit2 /> github.com/{{ GITHUB_OWNER }}</p>
      <p v-if="repo?.description" class="line">{{ repo.description }}</p>
      <p v-else-if="repos === null" class="line loading">{{ t('story.preview.loading') }}</p>
      <p v-if="repo" class="meta tabular">
        <span v-if="repo.primary_language">{{ repo.primary_language }}</span>
        <span class="stars"><Star />{{ number(repo.stars_count ?? 0) }}</span>
        <span v-if="repo.github_pushed_at">{{ t('story.preview.pushed', { year: repo.github_pushed_at.slice(0, 4) }) }}</span>
      </p>
    </template>

    <template v-else-if="view?.kind === 'project'">
      <div v-if="imageOf(project?.image ?? null)" class="image">
        <img :src="imageOf(project?.image ?? null)!" alt="" width="640" height="400" decoding="async">
      </div>
      <p class="title">{{ project?.name ?? view.text[lang] }}</p>
      <p class="host"><BookOpen /> {{ t('story.preview.case') }}</p>
      <p v-if="project?.tagline" class="line">{{ project.tagline }}</p>
      <p v-else-if="!projects[locale]" class="line loading">{{ t('story.preview.loading') }}</p>
    </template>

    <template v-else-if="view?.kind === 'site'">
      <p class="title">{{ view.title }}</p>
      <p class="host"><Globe /> {{ hostOf(view.href) }}</p>
      <p class="line">{{ view.line[lang] }}</p>
    </template>
  </div>
</template>

<style scoped>
.preview {
  position: fixed;
  z-index: 40;
  top: 0;
  left: 0;
  width: min(20rem, calc(100vw - 2rem));
  padding: 1rem 1.125rem 1.125rem;
  border-radius: var(--radius-group);
  background: var(--color-tile-2);
  box-shadow: 0 0 0 1px rgb(238 234 227 / 0.08), 0 28px 56px -16px rgb(0 0 0 / 0.75);
  pointer-events: none;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.18s var(--ease-out-quart), visibility 0s linear 0.18s;
}
.preview.on { opacity: 1; visibility: visible; transition: opacity 0.22s var(--ease-out-quart); animation: lift 0.35s var(--ease-out-expo); }
.preview.on.above { animation-name: drop; }
@keyframes lift { from { margin-top: 0.375rem; } }
@keyframes drop { from { margin-top: -0.375rem; } }

.image { margin: -0.375rem -0.5rem 0.875rem; aspect-ratio: 16 / 10; overflow: hidden; border-radius: 0.625rem; background: var(--color-tile); }
.image img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 0; }
.host { display: flex; align-items: center; gap: 0.375rem; margin-top: 0.125rem; font-size: 0.8125rem; color: var(--color-mute); }
.host svg { width: 0.875rem; height: 0.875rem; flex: none; }
.title { font-size: 1.0625rem; font-weight: 700; line-height: 1.25; letter-spacing: -0.012em; color: var(--color-ink); overflow-wrap: anywhere; }
.line {
  display: -webkit-box;
  margin-top: 0.625rem;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  font-size: 0.875rem;
  line-height: 1.45;
  color: var(--color-ink-2);
}
.loading { color: var(--color-mute); }
.meta { display: flex; flex-wrap: wrap; gap: 0.25rem 1rem; margin-top: 0.75rem; font-size: 0.8125rem; color: var(--color-mute); }
.stars { display: inline-flex; align-items: center; gap: 0.25rem; }
.stars svg { width: 0.8125rem; height: 0.8125rem; }

@media (prefers-reduced-motion: reduce) {
  .preview, .preview.on { transition: none; animation: none; }
}
</style>
