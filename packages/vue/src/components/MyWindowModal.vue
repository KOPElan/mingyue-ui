<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="my-modal-backdrop"
      :style="{ zIndex, paddingBottom: maximized ? '0.875rem' : bottomInset }"
      @click.self="onBackdropClick"
    >
      <div
        class="my-window-shell"
        role="dialog"
        aria-modal="true"
        :aria-label="title || undefined"
        :style="{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          borderRadius: '1.5rem',
          width: maximized ? '98vw' : 'min(94vw, 72rem)',
          height: maximized ? 'calc(100vh - 28px)' : '80vh',
          minHeight: `min(${minHeight}, 100%)`,
          maxHeight: '100%',
          transition: 'width 0.2s ease, height 0.2s ease',
        }"
      >
        <!-- Sibling frosted backdrop avoids nesting backdrop-filter on floating header pills -->
        <div class="my-window-glass-bg" style="z-index: 0;" aria-hidden="true" />
        <div
          class="my-window-top-scrim"
          style="position: absolute; top: 0; left: 0; right: 0; height: 66px; z-index: 20; pointer-events: none;"
          aria-hidden="true"
        />

        <!-- Floating Liquid Glass Titlebar -->
        <header
          style="position: absolute; top: 0.75rem; left: 0.875rem; right: 0.875rem; z-index: 30; display: flex; align-items: center; justify-content: space-between; gap: 0.625rem; pointer-events: none; user-select: none;"
        >
          <div
            v-my-glass
            class="my-glass my-pill"
            style="pointer-events: auto; height: 44px; display: inline-flex; align-items: center; gap: 0.5rem; padding: 0 0.875rem; min-width: 0; flex-shrink: 0;"
          >
            <slot name="icon" />
            <h2 style="margin: 0; font-size: 0.875rem; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
              {{ title }}
            </h2>
          </div>

          <div
            id="my-app-header-center-modal"
            style="flex: 1; display: flex; align-items: center; justify-content: center; min-width: 0; padding: 0 0.25rem; pointer-events: auto;"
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
              :title="headerSlot.title.value || labels.refresh || windowLabels.refresh"
              :aria-label="headerSlot.title.value || labels.refresh || windowLabels.refresh"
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
            <div id="my-app-header-extra-modal" style="display: inline-flex; align-items: center; gap: 0.25rem;" />
            <slot name="actions" />
            <button
              v-if="showFullscreen"
              type="button"
              class="my-btn"
              data-variant="ghost"
              data-size="icon-sm"
              :title="labels.fullscreen || windowLabels.fullscreen"
              :aria-label="labels.fullscreen || windowLabels.fullscreen"
              @click="emit('fullscreen')"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              </svg>
            </button>
            <button
              v-if="showMaximize"
              type="button"
              class="my-btn"
              data-variant="ghost"
              data-size="icon-sm"
              :title="maximizeLabel"
              :aria-label="maximizeLabel"
              @click="emit('update:maximized', !maximized)"
            >
              <svg v-if="maximized" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7" />
              </svg>
              <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
              </svg>
            </button>
            <button
              type="button"
              class="my-btn"
              data-variant="ghost"
              data-size="icon-sm"
              :title="labels.close || windowLabels.close"
              :aria-label="labels.close || windowLabels.close"
              @click="close"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        </header>

        <!-- App Body -->
        <div
          :style="
            flexContent
              ? {
                  position: 'relative',
                  zIndex: 10,
                  flex: 1,
                  minHeight: 0,
                  padding: '68px 1.25rem 1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                }
              : {
                  position: 'relative',
                  zIndex: 10,
                  flex: 1,
                  minHeight: 0,
                  padding: '68px 1.25rem 1.25rem',
                  overflowY: 'auto',
                }
          "
        >
          <slot />
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { useWindowLabels } from '../composables/locale'
import { computed, nextTick, onBeforeUnmount, provide, watch } from 'vue'
import { refreshAllLiquidGlass } from '@mingyue-ui/core'
import { registerAppHeaderTarget, useAppHeaderSlot } from '../composables/useAppHeader'
import { vMyGlass } from '../directives/vMyGlass'

const windowLabels = useWindowLabels()

provide('myInAppModal', true)
registerAppHeaderTarget('modal')
const headerSlot = useAppHeaderSlot('modal')

const props = withDefaults(
  defineProps<{
    open: boolean
    title?: string
    labels?: Partial<Record<'refresh' | 'fullscreen' | 'maximize' | 'restore' | 'close', string>>
    zIndex?: number
    minHeight?: string
    bottomInset?: string
    maximized?: boolean
    showFullscreen?: boolean
    showMaximize?: boolean
    closeOnBackdrop?: boolean
    closeOnEsc?: boolean
    flexContent?: boolean
  }>(),
  {
    title: '',
    labels: () => ({}),
    minHeight: '500px',
    bottomInset: '5.5rem',
    maximized: false,
    showFullscreen: true,
    showMaximize: true,
    closeOnBackdrop: false,
    closeOnEsc: true,
    flexContent: false,
  },
)

const emit = defineEmits<{
  'update:open': [value: boolean]
  'update:maximized': [value: boolean]
  fullscreen: []
}>()

const maximizeLabel = computed(() => props.maximized
  ? props.labels.restore || windowLabels.restore
  : props.labels.maximize || windowLabels.maximize)

function close() {
  emit('update:open', false)
}

function onBackdropClick() {
  if (props.closeOnBackdrop) close()
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && !e.defaultPrevented && !e.isComposing && props.open && props.closeOnEsc) {
    close()
  }
}

watch(
  () => props.open,
  (isOpen) => {
    if (typeof document === 'undefined') return
    if (isOpen) {
      document.addEventListener('keydown', onKeydown)
      void nextTick(() => refreshAllLiquidGlass())
    } else {
      document.removeEventListener('keydown', onKeydown)
    }
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.removeEventListener('keydown', onKeydown)
  }
})
</script>
