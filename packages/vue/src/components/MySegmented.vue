<template>
  <div
    v-my-glass="variant === 'glass'"
    :class="['my-segmented', variant === 'glass' && 'my-glass']"
    :data-size="size === 'sm' ? 'sm' : undefined"
    role="tablist"
  >
    <button
      v-for="opt in options"
      :key="opt.value"
      type="button"
      class="my-tab"
      role="tab"
      :data-active="opt.value === modelValue ? 'true' : 'false'"
      :aria-selected="opt.value === modelValue ? 'true' : 'false'"
      @click="$emit('update:modelValue', opt.value)"
    >
      <slot name="item-icon" :option="opt" :active="opt.value === modelValue" />
      <span>{{ opt.label }}</span>
      <span v-if="opt.count !== undefined" style="opacity: 0.78; font-variant-numeric: tabular-nums;">
        ({{ opt.count }})
      </span>
      <span v-else-if="opt.badge !== undefined" class="my-badge" style="padding: 0.1rem 0.4rem;">
        {{ opt.badge }}
      </span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { vMyGlass } from '../directives/vMyGlass'

export type MySegmentedVariant = 'capsule' | 'glass'
export type MySegmentedSize = 'sm' | 'md'

export interface MySegmentedOption {
  value: string
  label: string
  badge?: string | number
  count?: string | number
}

withDefaults(
  defineProps<{
    modelValue: string
    options: MySegmentedOption[]
    variant?: MySegmentedVariant
    size?: MySegmentedSize
  }>(),
  {
    variant: 'capsule',
    size: 'md',
  },
)

defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>
