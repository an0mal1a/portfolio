<script setup lang="ts">
import { GOOGLE_BUSINESS_MAPS, PHONE, PROFILES } from '~/content/profiles'
import { SERVICE_PAGES, ZONES, getServices } from '~/content/services'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const head = useLocaleHead({ seo: true })
const { public: { siteUrl, umamiScriptUrl, umamiWebsiteId } } = useRuntimeConfig()

useHead(() => ({
  htmlAttrs: { lang: head.value.htmlAttrs?.lang },
  link: head.value.link ?? [],
  meta: head.value.meta ?? [],
  titleTemplate: (title?: string) => (title ? `${title} · Pablo Diez` : 'Pablo Diez'),
}))

// Umami. It only counts visits to the live domain, and an anchor is not a new page.
if (umamiScriptUrl && umamiWebsiteId) {
  useHead({
    script: [{
      'key': 'umami',
      'src': umamiScriptUrl,
      'defer': true,
      'fetchpriority': 'low',
      'data-website-id': umamiWebsiteId,
      'data-domains': new URL(siteUrl).hostname,
      'data-exclude-hash': 'true',
    }],
  })
}

useSchemaOrg([
  definePerson({
    'name': 'Pablo Diez',
    'url': siteUrl,
    'image': `${siteUrl}/images/pablo-color.jpg`,
    'jobTitle': t('schema.jobTitle'),
    'sameAs': PROFILES.map(p => p.url),
    'knowsAbout': ['Web design', 'Web development', 'Custom software', 'CRM', 'AI automation', 'Offensive security', 'Nuxt', 'Vue', 'Rust', 'Python', 'PostgreSQL'],
    'address': { '@type': 'PostalAddress', 'addressLocality': 'Ibiza', 'addressRegion': 'Illes Balears', 'addressCountry': 'ES' },
  }),
  defineLocalBusiness({
    '@type': 'ProfessionalService',
    '@id': `${siteUrl}/#business`,
    'name': t('schema.businessName'),
    'description': t('seo.home.description'),
    'url': siteUrl,
    'telephone': PHONE.display,
    'image': `${siteUrl}${ogCard('es')}`,
    'logo': `${siteUrl}/icon-512.png?v=5`,
    'founder': { '@id': `${siteUrl}/#identity` },
    'address': { '@type': 'PostalAddress', 'addressLocality': 'Ibiza', 'addressRegion': 'Illes Balears', 'addressCountry': 'ES' },
    'areaServed': [
      { '@type': 'Place', 'name': 'Ibiza', 'sameAs': 'https://es.wikipedia.org/wiki/Ibiza' },
      ...ZONES.map(name => ({ '@type': 'AdministrativeArea', name })),
      { '@type': 'Country', 'name': 'España' },
    ],
    'knowsLanguage': ['es', 'en'],
    'hasMap': GOOGLE_BUSINESS_MAPS,
    'sameAs': [...PROFILES.map(p => p.url), GOOGLE_BUSINESS_MAPS],
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': t('nav.services'),
      'itemListElement': SERVICE_PAGES.map(id => ({
        '@type': 'Offer',
        'itemOffered': { '@type': 'Service', 'name': getServices(locale.value)[id].name, 'url': `${siteUrl}${localePath(id)}` },
      })),
    },
  } as Record<string, unknown>),
  defineWebSite({ name: 'Pablo Diez', inLanguage: ['es-ES', 'en'] }),
  defineWebPage(),
])
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
