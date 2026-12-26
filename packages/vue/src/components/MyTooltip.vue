<template>
  <span
    ref="triggerRef"
    style="display: inline-flex;"
    @mouseenter="scheduleShow"
    @mouseleave="hide"
    @focusin="showNow"
    @focusout="hide"
  >
    <slot />
  </span>

  <Teleport to="body">
    <div
      v-if="visible && (content || subtitle || $slots.content)"
      class="my-popover my-tooltip"
      :data-rich="subtitle ? 'true' : undefined"
      role="tooltip"
      :style="tooltipStyle"
    >
      <slot name="content">
        <div style="display: flex; align-items: center; gap: 0.375rem; min-width: 0;">
          <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">{{ content }}</span>
          <span
            v-if="badge !== undefined && badge !== ''"
            class="my-badge"
            data-tone="accent"
            style="padding: 0.0625rem 0.375rem; font-size: 0.625rem; flex-shrink: 0;"
          >
            {{ badge }}
          </span>
        </div>
        <span
          v-if="subtitle"
          style="font-size: 0.6875rem; font-weight: 400; color: var(--my-fg-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;"
        >
          {{ subtitle }}
        </span>
      </slot>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'

export type MyTooltipPlacement = 'top' | 'bottom' | 'left' | 'right'

const props = withDefaults(
  defineProps<{
    content?: string
    subtitle?: string
    badge?: string | number
    placement?: MyTooltipPlacement
    delay?: number
    offset?: number
    disabled?: boolean
  }>(),
  {
    content: '',
    subtitle: '',
    badge: undefined,
    placement: 'top',
    delay: 120,
    offset: 8,
    disabled: false,
  },
)

const triggerRef = ref<HTMLElement | null>(null)
const visible = ref(false)
const pos = ref({ top: 0, left: 0 })
let timer: ReturnType<typeof setTimeout> | null = null

const tooltipStyle = computed(() => {
  const transforms: Record<MyTooltipPlacement, string> = {
    top: 'translate(-50%, -100%)',
    bottom: 'translate(-50%, 0)',
    left: 'translate(-100%, -50%)',
    right: 'translate(0, -50%)',
  }
  return {
    position: 'fixed' as const,
    top: `${pos.value.top}px`,
    left: `${pos.value.left}px`,
    transform: transforms[props.placement],
    zIndex: 180,
  }
})

function updatePosition() {
  const el = triggerRef.value
  if (!el) return
  const r = el.getBoundingClientRect()
  if (props.placement === 'bottom') {
    pos.value = { top: r.bottom + props.offset, left: r.left + r.width / 2 }
  } else if (props.placement === 'left') {
    pos.value = { top: r.top + r.height / 2, left: r.left - props.offset }
  } else if (props.placement === 'right') {
    pos.value = { top: r.top + r.height / 2, left: r.right + props.offset }
  } else {
    pos.value = { top: r.top - props.offset, left: r.left + r.width / 2 }
  }
}

function clearTimer() {
  if (timer) {
    clearTimeout(timer)
    timer = null
  }
}

function showNow() {
  if (props.disabled) return
  clearTimer()
  updatePosition()
  visible.value = true
}

function scheduleShow() {
  if (props.disabled) return
  clearTimer()
  if (props.delay <= 0) {
    showNow()
    return
  }
  timer = setTimeout(() => {
    showNow()
  }, props.delay)
}

function hide() {
  clearTimer()
  visible.value = false
}

onBeforeUnmount(clearTimer)
</script>
