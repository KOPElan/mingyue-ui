<template>
  <div class="my-progress" role="progressbar" :aria-valuenow="value" aria-valuemin="0" :aria-valuemax="max">
    <div
      class="my-progress-bar"
      :data-tone="tone === 'accent' ? undefined : tone"
      :style="{ width: `${pct}%` }"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    value: number
    max?: number
    tone?: 'accent' | 'success' | 'warning' | 'danger'
  }>(),
  {
    max: 100,
    tone: 'accent',
  },
)

const pct = computed(() => {
  if (props.max <= 0) return 0
  return Math.max(0, Math.min(100, (props.value / props.max) * 100))
})
</script>
