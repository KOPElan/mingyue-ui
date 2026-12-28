<template>
  <div class="my-chip-group" role="group" :aria-label="label">
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{ label?: string }>()
</script>
