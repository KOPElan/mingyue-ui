<template>
  <ul class="my-list" :aria-label="label" :data-divided="divided || undefined"><slot /></ul>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ label?: string; divided?: boolean }>(), { divided: true })
</script>
