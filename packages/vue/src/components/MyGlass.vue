<template>
  <component
    :is="as"
    v-my-glass
    class="my-glass"
    :class="{
      'my-pill': pill,
      'my-glass-popover': popover,
      'my-glass-hover': hover,
    }"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
import { vMyGlass } from '../directives/vMyGlass'

withDefaults(
  defineProps<{
    as?: string
    pill?: boolean
    popover?: boolean
    hover?: boolean
  }>(),
  {
    as: 'div',
    pill: false,
    popover: false,
    hover: false,
  },
)
</script>
