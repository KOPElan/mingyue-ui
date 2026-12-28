<template>
  <div ref="viewport" class="my-scroll-area" :data-axis="axis" :style="{ maxHeight }"
    :role="label ? 'region' : undefined" :aria-label="label" tabindex="0">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
withDefaults(defineProps<{ axis?: 'x' | 'y' | 'both'; maxHeight?: string; label?: string }>(), { axis: 'y' })
const viewport = ref<HTMLElement>()
defineExpose({ viewport })
</script>
