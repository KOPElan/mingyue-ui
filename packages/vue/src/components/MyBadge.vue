<template>
  <span class="my-badge" :data-tone="tone">
    <slot />
  </span>
</template>

<script setup lang="ts">
export type MyBadgeTone = 'neutral' | 'info' | 'accent' | 'success' | 'warning' | 'danger'

withDefaults(
  defineProps<{
    tone?: MyBadgeTone
  }>(),
  {
    tone: 'neutral',
  },
)
</script>
