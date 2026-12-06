<script setup lang="ts">
import { TAG_CLASS, type TagTone } from '~/utils/sheet'

/** A register line, as on the brandboard: a coloured tag, a hairline to the edge and an optional note at the end. */
const props = withDefaults(defineProps<{ tag: string, tone?: TagTone, meta?: string }>(), { tone: 'paper', meta: undefined })
</script>

<template>
  <div class="reg">
    <span class="tag" :class="TAG_CLASS[props.tone]">{{ props.tag }}</span>
    <span class="rule" aria-hidden="true" />
    <span v-if="props.meta || $slots.default" class="spec-label meta"><slot>{{ props.meta }}</slot></span>
  </div>
</template>

<style scoped>
.reg { display: flex; align-items: center; gap: 0.75rem; min-width: 0; }
.rule { flex: 1; min-width: 1.5rem; height: 1px; background: var(--color-line-strong); }
.meta { white-space: nowrap; }
</style>
