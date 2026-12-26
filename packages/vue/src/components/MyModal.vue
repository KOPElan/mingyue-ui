<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="my-modal-backdrop"
      @click.self="onBackdropClick"
    >
      <div
        v-my-glass
        class="my-glass my-glass-popover"
        role="dialog"
        aria-modal="true"
        :style="{
          width: `min(${width}, 100%)`,
          padding: '1.5rem',
          borderRadius: 'var(--my-radius-xl)',
        }"
      >
        <div
          v-if="title || $slots.header"
          style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; margin-bottom: 0.875rem;"
        >
          <slot name="header">
            <span style="font-size: 0.9375rem; font-weight: 600;">{{ title }}</span>
          </slot>
          <button
            type="button"
            class="my-btn"
            data-variant="ghost"
            data-size="icon-xs"
            aria-label="Close"
            @click="emit('update:open', false)"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <slot />

        <div
          v-if="$slots.footer"
          style="display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 0.5rem; margin-top: 1.25rem;"
        >
          <slot name="footer" />
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, watch } from 'vue'
import { refreshAllLiquidGlass } from '@mingyue-ui/core'
import { vMyGlass } from '../directives/vMyGlass'

const props = withDefaults(
  defineProps<{
    open: boolean
    title?: string
    width?: string
    closeOnBackdrop?: boolean
    closeOnEsc?: boolean
  }>(),
  {
    title: '',
    width: '460px',
    closeOnBackdrop: true,
    closeOnEsc: true,
  },
)

const emit = defineEmits<{
  'update:open': [value: boolean]
}>()

function onBackdropClick() {
  if (props.closeOnBackdrop) {
    emit('update:open', false)
  }
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.open && props.closeOnEsc) {
    emit('update:open', false)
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
