<script setup lang="ts">
import { FileText } from '@lucide/vue'
import type { Client } from '#shared/types/api'
import { CERTIFICATES, CV_URL, STUDIES } from '~/content/credentials'

const { t } = useI18n()
const localePath = useLocalePath()
const { public: { siteUrl } } = useRuntimeConfig()
const { data: clients } = await useFetch<Client[]>('/api/clients', { key: 'clients', default: () => [] })

usePageSeo({ title: t('seo.about.title'), description: t('seo.about.description'), type: 'profile' })
useSchemaOrg([
  // Google requires a profile page to say whose profile it is.
  defineWebPage({ '@type': 'ProfilePage', 'mainEntity': { '@id': `${siteUrl}/#identity` } } as Record<string, unknown>),
  definePerson({
    'name': 'Pablo Diez',
    'url': siteUrl,
    'hasCredential': [...STUDIES, ...CERTIFICATES].map(c => ({
      '@type': 'EducationalOccupationalCredential',
      'name': c.name,
      'credentialCategory': STUDIES.includes(c) ? 'degree' : 'certificate',
      'recognizedBy': { '@type': 'Organization', 'name': c.issuer },
      ...(c.verify && { url: c.verify, identifier: c.credentialId }),
      ...(c.date.length === 10 && { dateCreated: c.date }),
    })),
  } as Record<string, unknown>),
  defineBreadcrumb({ itemListElement: [{ name: t('breadcrumb.home'), item: localePath('index') }, { name: t('nav.about'), item: localePath('about') }] }),
])
</script>

<template>
  <div>
    <section class="intro container-x">
      <div>
        <h1 class="h-page max-w-[13ch]">{{ t('about.title') }}</h1>
        <div class="lead mt-8 grid max-w-[60ch] gap-5">
          <p>{{ t('about.p1') }}</p>
          <p>{{ t('about.p2') }}</p>
          <p>{{ t('about.p3') }}</p>
        </div>
        <UiButton :href="CV_URL" variant="ghost" class="mt-9">
          {{ t('about.cv') }}
          <template #icon><FileText aria-hidden="true" /></template>
        </UiButton>
      </div>
      <figure>
        <div class="portrait">
          <NuxtImg src="/images/pablo-color.jpg" :alt="t('hero.portraitAlt')" width="560" height="700" densities="x1 x2" class="aspect-[4/5] w-full object-cover" loading="eager" fetchpriority="high" />
        </div>
        <figcaption class="mt-4 flex justify-between text-[0.9375rem] text-mute">
          <span class="font-semibold text-ink">Pablo Diez</span><span>{{ t('contact.place') }}</span>
        </figcaption>
      </figure>
    </section>

    <AboutStory />

    <AboutPrinciples />

    <AboutTools />

    <CredentialsSection />

    <ClientsSection v-if="clients?.length" :clients="clients" />

    <ContactSection />
  </div>
</template>

<style scoped>
.intro {
  display: grid;
  gap: 3.5rem var(--gutter);
  padding-top: clamp(2rem, 4vw, 3.5rem);
  align-items: end;
}
@media (min-width: 64rem) { .intro { grid-template-columns: minmax(0, 7fr) minmax(0, 4fr); } }
.portrait { overflow: hidden; border-radius: var(--radius-panel); background: var(--color-raise); }
</style>
