<template>
  <div class="my-canvas-page" style="min-height: 100vh; position: relative;">
    <div class="my-window-glass-bg" style="position: fixed; z-index: 0;" aria-hidden="true" />
    <div
      class="my-window-top-scrim"
      style="position: fixed; top: 0; left: 0; right: 0; height: 72px; z-index: 20; pointer-events: none;"
      aria-hidden="true"
    />

    <header
      style="position: fixed; top: 0.875rem; left: 0; right: 0; z-index: 30; pointer-events: none; user-select: none;"
    >
      <div
        style="max-width: 80rem; margin: 0 auto; padding: 0 1rem; display: flex; align-items: center; justify-content: space-between; gap: 0.75rem;"
      >
        <div
          v-my-glass
          class="my-glass my-pill"
          style="pointer-events: auto; height: 44px; display: inline-flex; align-items: center; gap: 0.5rem; padding: 0 0.875rem 0 0.375rem; flex-shrink: 0; min-width: 0;"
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
          <div v-if="showBack" class="my-divider" />
          <slot name="icon" />
          <h1 style="margin: 0; font-size: 0.875rem; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
            {{ title }}
          </h1>
        </div>

        <div
          id="my-app-header-center-page"
          style="flex: 1; display: flex; align-items: center; justify-content: center; min-width: 0; pointer-events: auto;"
        >
          <slot name="center" />
        </div>

        <div
          v-my-glass
          class="my-glass my-pill"
          style="pointer-events: auto; height: 44px; display: inline-flex; align-items: center; gap: 0.25rem; padding: 0 0.375rem; flex-shrink: 0;"
        >
          <button
            v-if="headerSlot.active.value"
            type="button"
            class="my-btn"
            data-variant="ghost"
            data-size="icon-sm"
            :title="headerSlot.title.value || 'Refresh'"
            :aria-label="headerSlot.title.value || 'Refresh'"
            :disabled="headerSlot.disabled.value"
            @click="headerSlot.triggerRefresh()"
          >
            <span v-if="headerSlot.loading.value" class="my-spinner" data-size="sm" aria-hidden="true" />
            <svg v-else width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
              <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
              <path d="M16 16h5v5" />
            </svg>
          </button>
          <div id="my-app-header-extra-page" style="display: inline-flex; align-items: center; gap: 0.25rem;" />
          <slot name="actions" />
        </div>
      </div>
    </header>

    <main
      :style="
        flexContent
          ? {
              position: 'relative',
              zIndex: 10,
              maxWidth: '80rem',
              margin: '0 auto',
              padding: '80px 1rem 1.25rem',
              height: '100dvh',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }
          : {
              position: 'relative',
              zIndex: 10,
              maxWidth: '80rem',
              margin: '0 auto',
              padding: '80px 1rem 2rem',
              boxSizing: 'border-box',
            }
      "
    >
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
import { registerAppHeaderTarget, useAppHeaderSlot } from '../composables/useAppHeader'
import { vMyGlass } from '../directives/vMyGlass'

withDefaults(
  defineProps<{
    title?: string
    showBack?: boolean
    backLabel?: string
    flexContent?: boolean
  }>(),
  {
    title: '',
    showBack: true,
    backLabel: 'Back',
    flexContent: false,
  },
)

const emit = defineEmits<{
  back: []
}>()

registerAppHeaderTarget('page')
const headerSlot = useAppHeaderSlot('page')
</script>
