<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="my-modal-backdrop"
      :style="{
        padding: '0.75rem',
        justifyContent: side === 'left' ? 'flex-start' : 'flex-end',
        alignItems: 'stretch',
      }"
      @click.self="onBackdropClick"
    >
      <div
        v-my-glass
        class="my-glass my-glass-popover my-drawer"
        role="dialog"
        aria-modal="true"
        :style="{ width: `min(${width}, 100%)` }"
      >
        <div v-if="title || $slots.header" class="my-drawer-head">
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

        <div class="my-drawer-body">
          <slot />
        </div>

        <div v-if="$slots.footer" class="my-drawer-foot">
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

export type MyDrawerSide = 'left' | 'right'

const props = withDefaults(
  defineProps<{
    open: boolean
    title?: string
    side?: MyDrawerSide
    width?: string
    closeOnBackdrop?: boolean
    closeOnEsc?: boolean
  }>(),
  {
    title: '',
    side: 'right',
    width: '400px',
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
