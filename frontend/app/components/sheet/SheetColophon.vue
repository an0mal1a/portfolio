<script setup lang="ts">
/** The brandboard's sign-off: the three colour slips, a rule and the tagline. */
</script>

<template>
  <div class="colophon" aria-hidden="true">
    <span class="strip"><i /><i /><i /></span>
    <span class="rule" />
    <span lang="en" class="line">Ideas into systems.</span>
  </div>
</template>

<style scoped>
.colophon { display: flex; align-items: center; gap: clamp(0.875rem, 2vw, 1.25rem); }
.strip { display: flex; gap: 0.375rem; padding-left: 0.25rem; }
.strip i { display: block; height: 0.625rem; transform: skewX(-24deg); }
.strip i:nth-child(1) { width: clamp(2.5rem, 5vw, 4.5rem); background: var(--color-tally); }
.strip i:nth-child(2) { width: clamp(1.75rem, 3.6vw, 3.25rem); background: var(--color-ultra); }
.strip i:nth-child(3) { width: clamp(1.25rem, 2.5vw, 2.25rem); background: var(--color-oxide); }
.rule { flex: 1; height: 1px; background: var(--color-line-strong); }
.line { font-family: var(--font-mono); font-size: 0.75rem; font-weight: 600; letter-spacing: 0.28em; text-transform: uppercase; white-space: nowrap; }
@media (max-width: 30rem) { .line { letter-spacing: 0.18em; font-size: 0.6875rem; } }
</style>
