<template>
  <Teleport to="body" :disabled="contained">
    <Transition name="my-drawer-slide" appear>
      <div
        v-if="open"
        class="my-modal-backdrop my-drawer-layer"
        :data-side="side"
        :data-contained="contained || undefined"
        :style="{ zIndex, justifyContent: vertical ? 'stretch' : side === 'left' ? 'flex-start' : 'flex-end' }"
        @click.self="closeOnBackdrop && close()"
        @keydown.esc="contained && closeOnEsc && close()"
      >
        <div
          ref="panel"
          v-my-glass
          class="my-glass my-glass-popover my-drawer"
          :role="contained ? 'region' : 'dialog'"
          :aria-modal="contained ? undefined : true"
          :aria-label="ariaLabel || title || undefined"
          tabindex="-1"
          :style="{
            width: vertical ? '100%' : width,
            height: vertical ? height : '100%',
            '--my-drawer-opacity': opacity,
          }"
        >
          <div v-if="title || $slots.header || showClose" class="my-drawer-head">
            <slot name="header"><strong v-if="title">{{ title }}</strong></slot>
            <button v-if="showClose" type="button" class="my-btn" data-variant="ghost"
              data-size="icon-sm" :aria-label="closeLabel" @click="close">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div class="my-drawer-body"><slot /></div>
          <div v-if="$slots.footer" class="my-drawer-foot"><slot name="footer" /></div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { useLocaleText } from '../composables/locale'
import { computed, ref } from 'vue'
import { vMyGlass } from '../directives/vMyGlass'
import { useModalFocus } from '../composables/useModalFocus'
import { useScrollLock } from '../composables/useScrollLock'

export type MyDrawerSide = 'left' | 'right' | 'top' | 'bottom'

const props = withDefaults(defineProps<{
  open: boolean
  title?: string
  ariaLabel?: string
  side?: MyDrawerSide
  width?: string
  height?: string
  surfaceOpacity?: number
  showClose?: boolean
  closeLabel?: string
  closeOnBackdrop?: boolean
  closeOnEsc?: boolean
  contained?: boolean
  zIndex?: number
}>(), {
  title: '',
  side: 'right',
  width: '400px',
  height: 'auto',
  showClose: true,
  closeOnBackdrop: true,
  closeOnEsc: true,
})
const closeLabel = useLocaleText(() => props.closeLabel, 'close', 'Close')
const emit = defineEmits<{ 'update:open': [value: boolean] }>()
const close = () => emit('update:open', false)
const vertical = computed(() => props.side === 'top' || props.side === 'bottom')
const opacity = computed(() => {
  const value = props.surfaceOpacity
  return value !== undefined && Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : undefined
})
const panel = ref<HTMLElement | null>(null)
const modal = computed(() => props.open && !props.contained)
useScrollLock(modal)
useModalFocus(computed(() => modal.value ? panel.value : null), () => {
  if (props.closeOnEsc) close()
})
</script>
