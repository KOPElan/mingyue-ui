<template>
  <component :is="as" class="my-text" :data-size="size" :data-tone="tone"
    :data-strong="strong || undefined" :data-truncate="truncate || undefined">
    <slot />
  </component>
</template>

<script setup lang="ts">
export type MyTextTone = 'default' | 'muted' | 'accent' | 'info' | 'success' | 'warning' | 'danger'
export type MyTextSize = 'caption' | 'label' | 'body' | 'section' | 'title'
withDefaults(defineProps<{
  as?: string
  size?: MyTextSize
  tone?: MyTextTone
  strong?: boolean
  truncate?: boolean
}>(), { as: 'span', size: 'body', tone: 'default' })
</script>
