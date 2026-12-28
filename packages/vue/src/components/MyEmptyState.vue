<template>
  <div
    class="my-empty"
    :style="{ padding: compact ? '1.25rem 1rem' : '2.25rem 1rem' }"
  >
    <div
      v-if="$slots.icon"
      style="width: 44px; height: 44px; border-radius: 0.875rem; background: var(--my-ctrl-bg); border: 1px solid var(--my-ctrl-border); display: inline-flex; align-items: center; justify-content: center; color: var(--my-fg-muted); margin-bottom: 0.25rem;"
    >
      <slot name="icon" />
    </div>

    <div v-if="title" style="font-size: 0.9rem; font-weight: 600; color: var(--my-fg);">
      {{ title }}
    </div>

    <p
      v-if="description || $slots.default"
      style="margin: 0; max-width: 360px; font-size: 0.8125rem; line-height: 1.55; color: var(--my-fg-muted);"
    >
      <slot>{{ description }}</slot>
    </p>

    <div v-if="$slots.actions" class="my-row" style="margin-top: 0.5rem; justify-content: center;">
      <slot name="actions" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useLocaleText } from '../composables/locale'
const props = withDefaults(
  defineProps<{
    title?: string
    description?: string
    compact?: boolean
  }>(),
  {
    description: '',
    compact: false,
  },
)
const title = useLocaleText(() => props.title, 'empty')
</script>
