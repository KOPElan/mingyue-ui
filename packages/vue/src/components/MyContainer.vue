<template>
  <component :is="as" class="my-container my-responsive" :data-flush="flush || undefined" :style="{ maxWidth }">
    <slot />
  </component>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ as?: string; maxWidth?: string; flush?: boolean }>(), { as: 'div' })
</script>
