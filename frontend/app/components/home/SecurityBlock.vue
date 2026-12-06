<script setup lang="ts">
import type { Component } from 'vue'
import { ChevronDown, ChevronRight, Gauge, KeyRound, MailCheck, ScanSearch } from '@lucide/vue'
import { SECURITY_HEADERS, type SecurityHeaderName } from '#shared/security-headers'
import type { SpecRow, TagTone } from '~/utils/sheet'

/**
 * Security told from the client's side, as a spec sheet: what everything ships
 * with and where it already works (the contact form's limit, Vestta's access
 * rules, the API's limit, the review before going live). The live proof stays,
 * folded at the end: the server renders the headers it is configured to send
 * (shared/security-headers.ts, the same list the middleware uses), and in the
 * browser a HEAD request to this page checks what actually arrived.
 */
const { t, tm, rt } = useI18n()
const localePath = useLocalePath()

const ICONS: Component[] = [MailCheck, KeyRound, Gauge, ScanSearch]
const TONES: TagTone[] = ['ultra', 'oxide', 'paper', 'line']
const cells = computed(() => (tm('security.cells') as { tag: string, title: string, body: string, spec: { k: string, v: string[] }[] }[]).map((c, i) => ({
  tag: rt(c.tag),
  title: rt(c.title),
  body: rt(c.body),
  spec: c.spec.map(r => ({ k: rt(r.k), v: r.v.map(x => rt(x)) })) as SpecRow[],
  icon: ICONS[i] ?? ScanSearch,
  tone: TONES[i] ?? 'line',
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
    <div class="head">
      <h2 id="security-title" v-reveal class="h-section max-w-[15ch]">{{ t('security.title') }}</h2>
      <p v-reveal="1" class="lead max-w-[46ch]">{{ t('security.lead') }}</p>
    </div>

    <ul class="sheet crop-marks">
      <li v-for="c in cells" :key="c.tag" class="cell">
        <SheetReg :tag="c.tag" :tone="c.tone" />
        <component :is="c.icon" class="cell-icon" :stroke-width="1" aria-hidden="true" />
        <h3 class="cell-title">{{ c.title }}</h3>
        <p class="cell-body">{{ c.body }}</p>
        <SheetSpec :rows="c.spec" class="cell-spec" />
      </li>
    </ul>

    <!-- The live proof, folded: open without JavaScript too. -->
    <details class="live panel">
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
.head { display: grid; gap: 1.5rem var(--gutter); align-items: end; }
@media (min-width: 64rem) { .head { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }

.sheet { margin-top: clamp(3rem, 6vw, 5rem); display: grid; border-block: 1px solid var(--color-line-strong); }
.cell { display: grid; align-content: start; padding: 2rem 0; }
.cell + .cell { border-top: 1px solid var(--color-line); }
@media (min-width: 48rem) and (max-width: 63.999rem) {
  .sheet { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .cell:nth-child(odd) { padding-right: 1.5rem; border-right: 1px solid var(--color-line); }
  .cell:nth-child(even) { padding-left: 1.5rem; }
  .cell:nth-child(2) { border-top: 0; }
}
@media (min-width: 64rem) {
  .sheet { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .cell { padding: 2.25rem clamp(1.25rem, 2vw, 1.75rem); }
  .cell:first-child { padding-left: 0; }
  .cell:last-child { padding-right: 0; }
  .cell + .cell { border-top: 0; border-left: 1px solid var(--color-line); }
}
.cell-icon { width: 3.25rem; height: 3.25rem; margin-top: 1.75rem; color: var(--color-ink); }
.cell-title { margin-top: 1.25rem; font-size: clamp(1.1875rem, 1rem + 0.5vw, 1.4375rem); font-weight: 720; line-height: 1.2; letter-spacing: -0.02em; }
.cell-body { margin-top: 0.5rem; font-size: 0.9375rem; color: var(--color-ink-2); }
.cell-spec { margin-top: 1.5rem; }

/* The live check: one raised line that opens into the literal headers. */
.live { margin-top: clamp(2rem, 4vw, 3rem); padding: 0 clamp(1.25rem, 3vw, 2rem); }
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
