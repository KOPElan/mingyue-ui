<template>
  <div class="my-canvas-page my-app-shell" style="min-height: 100dvh; position: relative;">
    <div class="my-window-glass-bg" style="position: fixed; z-index: 0;" aria-hidden="true" />
    <div
      class="my-window-top-scrim"
      style="position: fixed; top: 0; left: 0; right: 0; height: calc(72px + var(--my-header-extra, 0px)); z-index: 20; pointer-events: none;"
      aria-hidden="true"
    />

    <header
      :class="{ 'my-navbar-responsive': compactTitle }"
      style="position: fixed; top: 0.875rem; left: 0; right: 0; z-index: 30; pointer-events: none; user-select: none;"
    >
      <div
        class="my-navbar-split"
        :data-compact-title="compactTitle || undefined"
        :data-wrap-center="wrapCenter || undefined"
        style="max-width: 80rem; margin: 0 auto; padding: 0 1rem;"
      >
        <div
          v-my-glass
          class="my-glass my-pill my-navbar-segment"
          :data-has-back="showBack || undefined"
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
          <span v-if="compactTitle && $slots.icon" class="my-navbar-icon"><slot name="icon" /></span>
          <slot v-else name="icon" />
          <h1 style="margin: 0; font-size: 0.875rem; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
            {{ title }}
          </h1>
        </div>

        <div
          id="my-app-header-center-page"
          class="my-navbar-center"
        >
          <slot name="center" />
        </div>

        <div
          v-my-glass
          class="my-glass my-pill my-navbar-segment"
          data-compact="true"
        >
          <button
            v-if="headerSlot.active.value"
            type="button"
            class="my-btn"
            data-variant="ghost"
            data-size="icon-sm"
            :title="headerSlot.title.value || refreshLabel"
            :aria-label="headerSlot.title.value || refreshLabel"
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
      class="my-app-shell-main"
      :data-mobile-flex="mobileFlex || undefined"
      :style="{ '--my-mobile-bottom': mobileBottom }"
      :data-flex="flexContent ? 'true' : undefined"
    >
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
import { useLocaleText } from '../composables/locale'
import { registerAppHeaderTarget, useAppHeaderSlot } from '../composables/useAppHeader'
import { vMyGlass } from '../directives/vMyGlass'

const props = withDefaults(
  defineProps<{
    title?: string
    showBack?: boolean
    backLabel?: string
    compactTitle?: boolean
    wrapCenter?: boolean
    flexContent?: boolean
    mobileFlex?: boolean
    mobileBottom?: string
    refreshLabel?: string
  }>(),
  {
    title: '',
    showBack: true,
    flexContent: false,
  },
)
const backLabel = useLocaleText(() => props.backLabel, 'back', 'Back')
const refreshLabel = useLocaleText(() => props.refreshLabel, 'refresh', 'Refresh')

const emit = defineEmits<{
  back: []
}>()

registerAppHeaderTarget('page')
const headerSlot = useAppHeaderSlot('page')
</script>
