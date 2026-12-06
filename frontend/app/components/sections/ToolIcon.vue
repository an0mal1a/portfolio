<script setup lang="ts">
import type { Component } from 'vue'
import { Laptop, Printer3d, Smartphone } from '@lucide/vue'
import type { ServiceToolIcon } from '~/content/services'

/** The workshop's icons (Lucide, 1.5 stroke), by the name the service content gives them. */
const props = defineProps<{ icon: ServiceToolIcon }>()
const ICONS: Record<ServiceToolIcon, Component> = { 'laptop': Laptop, 'smartphone': Smartphone, 'printer-3d': Printer3d }
</script>

<template>
  <component :is="ICONS[props.icon]" :stroke-width="1.5" aria-hidden="true" />
</template>
