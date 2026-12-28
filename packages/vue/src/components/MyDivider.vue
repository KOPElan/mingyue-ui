<template>
  <span v-if="vertical" class="my-divider" role="separator" aria-orientation="vertical" />
  <div v-else class="my-separator" role="separator" aria-orientation="horizontal" :data-align="align">
    <span v-if="label || $slots.default"><slot>{{ label }}</slot></span>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ label?: string; vertical?: boolean; align?: 'start' | 'center' | 'end' }>(), {
  align: 'center',
})
</script>
