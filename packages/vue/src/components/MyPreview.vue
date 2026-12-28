<template>
  <section class="my-preview my-raised">
    <header v-if="title || $slots.actions || $slots.header" class="my-preview-head">
      <slot name="header">
        <h3 v-if="title || $slots.icon" class="my-section-title my-row">
          <slot name="icon" />
          {{ title }}
        </h3>
        <div v-if="$slots.actions" class="my-row"><slot name="actions" /></div>
      </slot>
    </header>
    <p v-if="description" class="my-lead">{{ description }}</p>
    <div class="my-preview-viewport" :data-my-density="contentDensity" :data-scene="!!image || undefined" :style="{ maxWidth, height }">
      <img v-if="image" :src="image" class="my-preview-wallpaper" alt="" draggable="false" />
      <slot />
    </div>
    <footer v-if="$slots.footer" class="my-preview-foot"><slot name="footer" /></footer>
    <slot name="extra" />
  </section>
</template>
<script setup lang="ts">
import type { MyDensity } from '@mingyue-ui/core'

defineProps<{
  title?: string
  description?: string
  maxWidth?: string
  height?: string
  image?: string
  /** Omit to inherit the enclosing layout. Applies only to the live example. */
  contentDensity?: MyDensity
}>()
</script>
