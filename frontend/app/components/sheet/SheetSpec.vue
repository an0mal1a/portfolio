<script setup lang="ts">
import type { SpecRow } from '~/utils/sheet'

/** The rows of a spec sheet: a mono label and its values, between hairlines. */
const props = defineProps<{ rows: readonly SpecRow[] }>()
const values = (v: SpecRow['v']) => (typeof v === 'string' ? [v] : v)
</script>

<template>
  <dl class="spec">
    <div v-for="r in props.rows" :key="r.k" class="row">
      <dt class="spec-label">{{ r.k }}</dt>
      <dd>
        <template v-for="(x, i) in values(r.v)" :key="x">
          <span class="item">{{ x }}</span><template v-if="i < values(r.v).length - 1"><span class="sep"><span class="sr-only">, </span></span><wbr></template>
        </template>
      </dd>
    </div>
  </dl>
</template>

<style scoped>
/* One label column for every row, as wide as the longest label: the values line up. */
.spec { display: grid; grid-template-columns: minmax(6.25rem, max-content) minmax(0, 1fr); column-gap: 1.25rem; border-top: 1px solid var(--color-line); }
.row {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: subgrid;
  align-items: baseline;
  padding: 0.6875rem 0;
  border-bottom: 1px solid var(--color-line);
}
dt { white-space: nowrap; }
dd { font-size: 0.9375rem; line-height: 1.45; color: var(--color-ink); }
.sep::before { content: "/"; margin: 0 0.45em; color: var(--color-faint); }
</style>
