<template>
  <component
    :is="as"
    v-my-glass="glass"
    class="my-card"
    :class="[glass ? 'my-glass' : 'my-panel', hover && 'my-glass-hover']"
    :data-padding="padding !== 'md' ? padding : undefined"
  >
    <slot name="header">
      <div v-if="title || subtitle || $slots.icon || $slots.extra" class="my-card-head">
        <div style="min-width: 0; flex: 1;">
          <h3 v-if="title" class="my-card-title">{{ title }}</h3>
          <p v-if="subtitle" class="my-card-subtitle">{{ subtitle }}</p>
        </div>
        <div v-if="$slots.icon || $slots.extra" class="my-row" style="flex-wrap: nowrap; gap: 0.375rem; flex-shrink: 0;">
          <slot name="extra" />
          <slot name="icon" />
        </div>
      </div>
    </slot>

    <div v-if="$slots.default" class="my-card-body" :class="bodyClass">
      <slot />
    </div>

    <div v-if="$slots.footer" class="my-card-foot">
      <slot name="footer" />
    </div>
  </component>
</template>

<script setup lang="ts">
import { vMyGlass } from '../directives/vMyGlass'

export type MyCardPadding = 'none' | 'sm' | 'md' | 'lg'

withDefaults(
  defineProps<{
    bodyClass?: string
    title?: string
    subtitle?: string
    glass?: boolean
    hover?: boolean
    padding?: MyCardPadding
    as?: string
  }>(),
  {
    title: '',
    subtitle: '',
    glass: false,
    hover: false,
    padding: 'md',
    as: 'section',
  },
)
</script>
