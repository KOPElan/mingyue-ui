<template>
  <component :is="as" :class="sub ? 'my-subpanel' : 'my-panel'">
    <slot />
  </component>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    as?: string
    sub?: boolean
  }>(),
  {
    as: 'div',
    sub: false,
  },
)
</script>
