<template>
  <component
    :is="as"
    v-my-glass="glass"
    :class="[glass ? 'my-glass my-pill my-capsule-glass' : 'my-capsule', hover && 'my-glass-hover']"
    :data-size="size !== 'md' ? size : undefined"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
import { vMyGlass } from '../directives/vMyGlass'

export type MyCapsuleSize = 'sm' | 'md' | 'lg'

withDefaults(
  defineProps<{
    as?: string
    glass?: boolean
    size?: MyCapsuleSize
    hover?: boolean
  }>(),
  {
    as: 'div',
    glass: false,
    size: 'md',
    hover: false,
  },
)
</script>
