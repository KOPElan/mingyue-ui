<template>
  <span class="my-icon" :role="label ? 'img' : undefined" :aria-label="label || undefined"
    :aria-hidden="label ? undefined : true" :style="{ fontSize: typeof size === 'number' ? size + 'px' : size }">
    <slot><component v-if="icon" :is="icon" aria-hidden="true" focusable="false" /></slot>
  </span>
</template>

<script setup lang="ts">
import type { Component } from 'vue'
defineProps<{ icon?: Component; label?: string; size?: number | string }>()
</script>
