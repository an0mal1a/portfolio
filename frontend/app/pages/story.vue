<script setup lang="ts">
import { ArrowLeft } from '@lucide/vue'
import { STORY, STORY_ARTICLE } from '~/content/story'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const { public: { siteUrl } } = useRuntimeConfig()
const lang = computed(() => (locale.value === 'en' ? 'en' as const : 'es' as const))
const words = STORY.flatMap(c => c.body[lang.value]).join(' ').split(/\s+/).length

usePageSeo({ title: t('seo.story.title'), description: t('seo.story.description'), type: 'article', titleTemplate: false })
useSeoMeta({
  articlePublishedTime: STORY_ARTICLE.published,
  articleAuthor: [`${siteUrl}${localePath('about')}`],
})
useSchemaOrg([
  defineArticle({
    '@type': 'Article',
    'headline': STORY_ARTICLE.headline[lang.value],
    'description': STORY_ARTICLE.dek[lang.value],
    'datePublished': STORY_ARTICLE.published,
    'dateModified': STORY_ARTICLE.published,
    'image': `${siteUrl}/images/pablo-color.jpg`,
    'wordCount': words,
    'about': { '@id': `${siteUrl}/#identity` },
    'author': { '@id': `${siteUrl}/#identity` },
  } as Record<string, unknown>),
  defineBreadcrumb({
    itemListElement: [
      { name: t('breadcrumb.home'), item: localePath('index') },
      { name: t('nav.about'), item: localePath('about') },
      { name: t('nav.story'), item: localePath('story') },
    ],
  }),
])
</script>

<template>
  <div>
    <StoryArticle />
    <nav class="container-x" :aria-label="t('breadcrumb.label')">
      <p class="back">
        <NuxtLinkLocale to="about" class="link-more"><ArrowLeft aria-hidden="true" class="size-4" />{{ t('story.back') }}</NuxtLinkLocale>
      </p>
    </nav>
    <ContactSection />
  </div>
</template>

<style scoped>
.back { max-width: 42rem; margin-inline: auto; padding-top: clamp(2.5rem, 5vw, 3.5rem); }
</style>
