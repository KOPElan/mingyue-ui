<template>
  <div
    class="my-progress"
    role="progressbar"
    :style="{ height }"
    :aria-valuenow="current"
    aria-valuemin="0"
    :aria-valuemax="limit"
  >
    <div
      class="my-progress-bar"
      :data-tone="tone === 'accent' ? undefined : tone"
      :style="{ width: `${(current / limit) * 100}%`, background: fill }"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    value: number
    max?: number
    height?: string
    fill?: string
    tone?: 'accent' | 'success' | 'warning' | 'danger'
  }>(),
  {
    max: 100,
    tone: 'accent',
  },
)

const limit = computed(() => Number.isFinite(props.max) && props.max > 0 ? props.max : 100)
const current = computed(() => {
  if (!Number.isFinite(props.value) || !Number.isFinite(props.max) || props.max <= 0) return 0
  return Math.max(0, Math.min(limit.value, props.value))
})
</script>
