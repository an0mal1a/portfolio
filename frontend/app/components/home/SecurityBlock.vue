<script setup lang="ts">
import type { Component } from 'vue'
import { ChevronDown, ChevronRight, Gauge, KeyRound, MailCheck, ScanSearch } from '@lucide/vue'
import { SECURITY_HEADERS, type SecurityHeaderName } from '#shared/security-headers'

/**
 * Security told from the client's side: one tile holding the four protections
 * everything ships with, each with where it already works (the contact form's
 * limit, Vestta's access rules, the API's limit, the review before going live).
 * The live proof stays, folded in a slim tile under it: the server renders the
 * headers it is configured to send (shared/security-headers.ts, the same list the
 * middleware uses), and in the browser a HEAD request to this page checks what
 * actually arrived.
 */
const { t, tm, rt } = useI18n()
const localePath = useLocalePath()

const ICONS: Component[] = [MailCheck, KeyRound, Gauge, ScanSearch]
const cells = computed(() => (tm('security.cells') as { title: string, body: string, spec: { k: string, v: string[] }[] }[]).map((c, i) => ({
  title: rt(c.title),
  body: rt(c.body),
  facts: c.spec.map(r => ({ k: rt(r.k), v: r.v.map(x => rt(x)).join(', ') })),
  icon: ICONS[i] ?? ScanSearch,
})))

const TOTAL = SECURITY_HEADERS.length
const received = ref<Record<string, string | null> | null>(null)
const response = ref<{ status: number, host: string } | null>(null)
const failed = ref(false)

onMounted(async () => {
  try {
    const res = await fetch(window.location.pathname, { method: 'HEAD', cache: 'no-store', credentials: 'omit' })
    received.value = Object.fromEntries(SECURITY_HEADERS.map(([name]) => [name, res.headers.get(name)]))
    response.value = { status: res.status, host: window.location.host }
  }
  catch {
    failed.value = true
  }
})

type RowState = 'configured' | 'ok' | 'missing'
const stateOf = (name: SecurityHeaderName): RowState => {
  if (!received.value) return 'configured'
  return received.value[name] ? 'ok' : 'missing'
}
const valueOf = (name: SecurityHeaderName, configured: string) => {
  if (!received.value) return configured
  return received.value[name] ?? t('security.missing')
}
const passed = computed(() => received.value ? SECURITY_HEADERS.filter(([name]) => received.value?.[name]).length : 0)
const allIn = computed(() => !!received.value && passed.value === TOTAL)
</script>

<template>
  <section id="seguridad" class="security container-x" aria-labelledby="security-title">
    <header class="head">
      <h2 id="security-title" v-reveal class="h-section max-w-[15ch]">{{ t('security.title') }}</h2>
      <p v-reveal="1" class="lead max-w-[46ch]">{{ t('security.lead') }}</p>
    </header>

    <ul class="tile protections">
      <li v-for="c in cells" :key="c.title" class="protection">
        <component :is="c.icon" class="p-icon" :stroke-width="1.5" aria-hidden="true" />
        <h3 class="p-title">{{ c.title }}</h3>
        <p class="p-body">{{ c.body }}</p>
        <dl class="p-facts">
          <div v-for="f in c.facts" :key="f.k" class="p-fact">
            <dt>{{ f.k }}</dt>
            <dd>{{ f.v }}</dd>
          </div>
        </dl>
      </li>
    </ul>

    <!-- The live proof, folded: open without JavaScript too. -->
    <details class="live tile">
      <summary>
        <span class="dot" :class="{ ok: allIn, bad: failed || (received && !allIn) }" aria-hidden="true" />
        <span class="live-text">
          <b>{{ t('security.liveTitle') }}</b>
          <span class="count tabular" aria-live="polite">
            <template v-if="failed">{{ t('security.failed') }}</template>
            <template v-else-if="received">{{ t('security.checked', { n: passed, total: TOTAL }) }}</template>
            <template v-else>{{ t('security.configured', { total: TOTAL }) }}</template>
          </span>
        </span>
        <span class="show">{{ t('security.liveShow') }} <ChevronDown aria-hidden="true" /></span>
      </summary>
      <div class="live-body">
        <p class="live-lead">{{ t('security.liveLead') }}</p>
        <code class="response tabular"><b>HTTP {{ response?.status ?? 200 }}</b> · {{ response?.host ?? 'impablo.dev' }}</code>
        <ul>
          <li v-for="[name, configured] in SECURITY_HEADERS" :key="name" class="row" :data-state="stateOf(name)">
            <code><span class="row-dot" aria-hidden="true" />{{ name }}: <i>{{ valueOf(name, configured) }}</i></code>
            <p>{{ t(`security.rows.${name}`) }}</p>
          </li>
        </ul>
      </div>
    </details>

    <p class="evidence">
      <NuxtLink :to="localePath({ name: 'projects-slug', params: { slug: 'nightmare-framework' } })" class="link-more">
        {{ t('security.evidence') }} <ChevronRight aria-hidden="true" />
      </NuxtLink>
    </p>
  </section>
</template>

<style scoped>
.security { padding-top: var(--section); }
.head { display: grid; gap: 1.25rem; }

/* One tile, four protections: two to a row from 48rem, separated by air only. */
.protections {
  display: grid;
  gap: clamp(2.5rem, 5vw, 3.5rem) clamp(2rem, 5vw, 4.5rem);
  margin-top: clamp(2.5rem, 5vw, 3.75rem);
  padding: clamp(1.75rem, 4.5vw, 3.75rem);
}
@media (min-width: 48rem) { .protections { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.protection { display: grid; align-content: start; }
.p-icon { width: 2.5rem; height: 2.5rem; color: var(--color-ink); }
.p-title { margin-top: 1.25rem; font-size: clamp(1.3125rem, 1.05rem + 0.7vw, 1.75rem); font-weight: 720; line-height: 1.15; letter-spacing: -0.024em; }
.p-body { margin-top: 0.625rem; max-width: 42ch; color: var(--color-ink-2); }
/* Where it already works: two quiet lines, the label in grey. */
.p-facts { display: grid; gap: 0.375rem; margin-top: 1.25rem; font-size: 0.9375rem; line-height: 1.45; }
.p-fact { display: flex; flex-wrap: wrap; gap: 0 0.5rem; }
.p-fact dt { color: var(--color-mute); }
.p-fact dd { color: var(--color-ink); }

/* The live check: one raised line that opens into the literal headers. */
.live { margin-top: clamp(0.875rem, 1.6vw, 1.25rem); padding: 0 clamp(1.25rem, 3vw, 2rem); }
summary {
  display: flex;
  align-items: center;
  gap: 1rem;
  min-height: 4.5rem;
  padding: 1rem 0;
  cursor: pointer;
  list-style: none;
}
summary::-webkit-details-marker { display: none; }
.dot { flex: none; width: 0.5rem; height: 0.5rem; border-radius: 999px; background: var(--color-ink-2); }
.dot.ok { background: var(--color-tally); }
.dot.bad { background: var(--color-error); }
.live-text { display: flex; flex-wrap: wrap; gap: 0.125rem 0.875rem; align-items: baseline; }
.live-text b { font-weight: 700; }
.count { font-size: 0.9375rem; color: var(--color-mute); }
.show { margin-left: auto; display: inline-flex; align-items: center; gap: 0.375rem; flex: none; font-size: 0.9375rem; font-weight: 600; color: var(--color-ink-2); }
.show svg { width: 1.125rem; height: 1.125rem; transition: transform 0.4s var(--ease-out-expo); }
summary:hover .show { color: var(--color-ink); }
.live[open] .show svg { transform: rotate(180deg); }
.live-body { padding: 0.25rem 0 1.25rem; border-top: 1px solid var(--color-line); }
.live-lead { margin-top: 1.25rem; max-width: 60ch; color: var(--color-ink-2); }
/* Mono only for the literal response and header lines. */
.response { display: block; margin-top: 1.25rem; padding-bottom: 0.875rem; border-bottom: 1px solid var(--color-line); font-family: var(--font-mono); font-size: 0.8125rem; color: var(--color-mute); }
.response b { color: var(--color-ink); font-weight: 500; }
.row { display: grid; gap: 0.5rem 3rem; padding: 1rem 0; border-bottom: 1px solid var(--color-line); align-items: baseline; }
.row:last-child { border-bottom: 0; }
@media (min-width: 56rem) { .row { grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); } }
.row code { font-family: var(--font-mono); font-size: 0.8125rem; line-height: 1.65; color: var(--color-ink); overflow-wrap: anywhere; padding-left: 1.25rem; text-indent: -1.25rem; }
.row code i { font-style: normal; color: var(--color-mute); }
.row p { color: var(--color-ink-2); padding-left: 1.25rem; }
@media (min-width: 56rem) { .row p { padding-left: 0; } }
.row-dot { display: inline-block; width: 0.4375rem; height: 0.4375rem; margin-right: 0.8125rem; border-radius: 999px; vertical-align: 0.1em; background: var(--color-ink-2); }
.row[data-state="ok"] .row-dot { background: var(--color-tally); }
.row[data-state="missing"] .row-dot { background: var(--color-error); }
.evidence { margin-top: 1.75rem; }

@media (max-width: 40rem) {
  summary { display: grid; grid-template-columns: 0.5rem minmax(0, 1fr); gap: 0.5rem 1rem; }
  .dot { align-self: center; }
  .live-text { flex-direction: column; }
  .show { grid-column: 2; margin-left: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .show svg { transition: none; }
}
</style>
