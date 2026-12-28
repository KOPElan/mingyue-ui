<template>
  <component :is="as" class="my-flex" :data-gap="gap"
    :style="{ flexDirection: direction, flexWrap: wrap ? 'wrap' : 'nowrap', alignItems: align, justifyContent: justify }">
    <slot />
  </component>
</template>

<script setup lang="ts">
export type MyLayoutGap = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'
withDefaults(defineProps<{
  as?: string
  gap?: MyLayoutGap
  direction?: 'row' | 'column'
  wrap?: boolean
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline'
  justify?: 'start' | 'center' | 'end' | 'space-between' | 'space-around' | 'space-evenly'
}>(), { as: 'div', gap: 'sm', wrap: true })
</script>
