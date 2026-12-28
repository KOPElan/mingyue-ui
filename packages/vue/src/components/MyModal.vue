<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="my-modal-backdrop"
      :style="{ zIndex }"
      @click.self="onBackdropClick"
    >
      <div
        ref="dialog"
        v-my-glass
        tabindex="-1"
        :aria-label="title || undefined"
        class="my-glass my-glass-popover my-modal-panel"
        role="dialog"
        aria-modal="true"
        :style="{
          '--my-modal-opacity': surfaceOpacity,
          width: `min(${width}, 100%)`,
          padding: 'var(--my-modal-padding, 1.5rem)',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          maxHeight: 'calc(100dvh - 2rem)',
          borderRadius: 'var(--my-radius-xl)',
        }"
      >
        <div
          v-if="title || $slots.header || showClose"
          style="flex: none; display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; margin-bottom: 0.875rem;"
        >
          <slot name="header">
            <span v-if="title" style="font-size: 0.9375rem; font-weight: 600; overflow-wrap: anywhere;">{{ title }}</span>
          </slot>
          <button
            v-if="showClose"
            type="button"
            class="my-btn my-modal-close"
            style="align-self: flex-start; flex: none; margin-inline-start: auto;"
            data-variant="ghost"
            data-size="icon-xs"
            :aria-label="closeLabel"
            :disabled="closeDisabled"
            @click="emit('update:open', false)"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div ref="body" class="my-modal-body" style="min-height: 0; overflow-y: auto; overflow-wrap: anywhere;">
          <slot />
        </div>

        <div
          v-if="$slots.footer"
          style="flex: none; display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 0.5rem; margin-top: 1.25rem;"
        >
          <slot name="footer" />
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { useLocaleText } from '../composables/locale'
import { computed, ref, watch } from 'vue'
import { useModalFocus } from '../composables/useModalFocus'
import { refreshAllLiquidGlass } from '@mingyue-ui/core'
import { vMyGlass } from '../directives/vMyGlass'

const props = withDefaults(
  defineProps<{
    open: boolean
    title?: string
    width?: string
    surfaceOpacity?: number
    showClose?: boolean
    closeLabel?: string
    closeDisabled?: boolean
    zIndex?: number
    closeOnBackdrop?: boolean
    closeOnEsc?: boolean
  }>(),
  {
    title: '',
    width: '460px',
    showClose: true,
    closeDisabled: false,
    closeOnBackdrop: true,
    closeOnEsc: true,
  },
)
const closeLabel = useLocaleText(() => props.closeLabel, 'close', 'Close')

const surfaceOpacity = computed(() => {
  const alpha = props.surfaceOpacity
  return alpha !== undefined && Number.isFinite(alpha) ? Math.min(1, Math.max(0, alpha)) : undefined
})

const emit = defineEmits<{
  keydown: [event: KeyboardEvent]
  'update:open': [value: boolean]
}>()

function onBackdropClick() {
  if (!props.closeDisabled && props.closeOnBackdrop) {
    emit('update:open', false)
  }
}

const body = ref<HTMLElement | null>(null)
defineExpose({ body })
const dialog = ref<HTMLElement | null>(null)
useModalFocus(dialog, () => {
  if (!props.closeDisabled && props.closeOnEsc) emit('update:open', false)
}, event => emit('keydown', event))
watch(dialog, (el) => {
  if (el) refreshAllLiquidGlass()
}, { flush: 'post' })
</script>
