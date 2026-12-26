<template>
  <div class="my-alert" :data-tone="tone" role="status">
    <slot name="icon" />
    <div style="flex: 1; min-width: 0;">
      <div v-if="title" style="font-weight: 600; margin-bottom: 0.125rem;">{{ title }}</div>
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
export type MyAlertTone = 'info' | 'success' | 'warning' | 'danger'

withDefaults(
  defineProps<{
    tone?: MyAlertTone
    title?: string
  }>(),
  {
    tone: 'info',
    title: '',
  },
)
</script>
