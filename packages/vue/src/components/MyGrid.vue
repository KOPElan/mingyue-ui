<template>
  <component :is="as" class="my-grid" :data-gap="gap" :data-fixed="columns !== undefined || undefined" :style="tracks">
    <slot />
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Breakpoint } from '../composables/useBreakpoint'
import type { MyLayoutGap } from './MyFlex.vue'

export type MyGridColumns = number | Partial<Record<Breakpoint | 'base', number>>
const props = withDefaults(defineProps<{
  as?: string
  gap?: MyLayoutGap
  columns?: MyGridColumns
  minColumnWidth?: string
}>(), { as: 'div', gap: 'md' })

const tracks = computed(() => {
  const columns = typeof props.columns === 'number' ? { base: props.columns } : props.columns
  const vars: Record<string, string | undefined> = { '--my-grid-min': columns ? undefined : props.minColumnWidth }
  if (columns) {
    for (const size of ['base', 'sm', 'md', 'lg', 'xl'] as const) {
      const count = columns[size] ?? (size === 'base' ? 1 : undefined)
      if (count && Number.isInteger(count) && count > 0) vars['--my-cols-' + size] = String(count)
      else if (size === 'base') vars['--my-cols-base'] = '1'
    }
  }
  return vars
})
</script>
