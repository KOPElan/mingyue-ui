<template>
  <header :class="[container && 'my-container', sticky && 'my-navbar']">
    <div v-if="variant === 'unified'" v-my-glass class="my-glass my-pill my-navbar-pill" :data-size="size">
      <div class="my-row" style="flex-wrap: nowrap; min-width: 0;">
        <slot name="brand" />
      </div>

      <nav v-if="$slots.default" class="my-row" style="gap: 0.1875rem; flex-wrap: nowrap;">
        <slot />
      </nav>

      <div v-if="$slots.actions" class="my-row" style="flex-wrap: nowrap; gap: 0.375rem; flex-shrink: 0;">
        <slot name="actions" />
      </div>
    </div>

    <div v-else class="my-navbar-split" :data-wrap-center="wrapCenter || undefined">
      <slot name="left">
        <div
          v-my-glass
          class="my-glass my-pill my-navbar-segment"
          :data-has-back="showBack ? 'true' : undefined"
        >
          <button
            v-if="showBack"
            type="button"
            class="my-btn"
            data-variant="ghost"
            data-size="icon-sm"
            :title="backLabel"
            :aria-label="backLabel"
            @click="emit('back')"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="m12 19-7-7 7-7M19 12H5" />
            </svg>
          </button>
          <span v-if="showBack" class="my-divider" aria-hidden="true" />
          <slot name="icon" />
          <span
            v-if="title"
            style="font-size: 0.875rem; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;"
          >
            {{ title }}
          </span>
        </div>
      </slot>

      <div v-if="$slots.center || centerId" :id="centerId" class="my-navbar-center">
        <slot name="center" />
      </div>

      <div
        v-if="$slots.actions"
        v-my-glass
        class="my-glass my-pill my-navbar-segment"
        data-compact="true"
      >
        <slot name="actions" />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useLocaleText } from '../composables/locale'
import { vMyGlass } from '../directives/vMyGlass'

export type MyNavbarVariant = 'unified' | 'split'

const props = withDefaults(
  defineProps<{
    variant?: MyNavbarVariant
    size?: 'md' | 'lg'
    centerId?: string
    wrapCenter?: boolean
    sticky?: boolean
    container?: boolean
    title?: string
    showBack?: boolean
    backLabel?: string
  }>(),
  {
    variant: 'unified',
    sticky: true,
    container: true,
    title: '',
    showBack: false,
  },
)
const backLabel = useLocaleText(() => props.backLabel, 'back')

const emit = defineEmits<{
  back: []
}>()
</script>
