<template>
  <span
    v-if="anchor === undefined"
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
      ref="panel"
      role="tooltip"
      :style="{ position: 'fixed', top: pos.top + 'px', left: pos.left + 'px', zIndex: 180 }"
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
import { onBeforeUnmount, ref, watch, watchPostEffect } from 'vue'

export type MyTooltipPlacement = 'top' | 'bottom' | 'left' | 'right'

const props = withDefaults(
  defineProps<{
    anchor?: HTMLElement | null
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
const pending = ref(false)
const pos = ref({ top: 0, left: 0 })
let timer: ReturnType<typeof setTimeout> | null = null

const panel = ref<HTMLElement | null>(null)

// Measure the teleported surface before paint. Prefer the requested side, then
// flip at the viewport edge and clamp the cross axis for long labels.
function updatePosition() {
  const el = props.anchor ?? triggerRef.value
  if (!el || !panel.value) return
  const r = el.getBoundingClientRect()
  const { width, height } = panel.value.getBoundingClientRect()
  const gap = props.offset
  const pad = 8
  const vw = document.documentElement.clientWidth || window.innerWidth
  const vh = document.documentElement.clientHeight || window.innerHeight
  let left = r.left + (r.width - width) / 2
  let top = r.top + (r.height - height) / 2
  if (props.placement === 'right' || props.placement === 'left') {
    const right = vw - r.right
    const preferRight = props.placement === 'right'
    const fits = (preferRight ? right : r.left) >= width + gap + pad
    left = (fits ? preferRight : right >= r.left) ? r.right + gap : r.left - gap - width
  } else {
    const below = vh - r.bottom
    const preferBottom = props.placement === 'bottom'
    const fits = (preferBottom ? below : r.top) >= height + gap + pad
    top = (fits ? preferBottom : below >= r.top) ? r.bottom + gap : r.top - gap - height
  }
  pos.value = {
    top: Math.max(pad, Math.min(top, vh - height - pad)),
    left: Math.max(pad, Math.min(left, vw - width - pad)),
  }
}

watchPostEffect((onCleanup) => {
  if (!panel.value) return
  updatePosition()
  const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(updatePosition)
  observer?.observe(panel.value)
  const anchor = props.anchor ?? triggerRef.value
  const clipping = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => {
    if (entry && !entry.isIntersecting) hide()
  })
  if (anchor) clipping?.observe(anchor)
  onCleanup(() => {
    observer?.disconnect()
    clipping?.disconnect()
  })
})

function clearTimer() {
  pending.value = false
  if (timer !== null) {
    clearTimeout(timer)
    timer = null
  }
}

function showNow() {
  if (props.disabled) return
  clearTimer()
  visible.value = true
}

function scheduleShow() {
  if (props.disabled) return
  clearTimer()
  if (props.delay <= 0) {
    showNow()
    return
  }
  pending.value = true
  timer = setTimeout(showNow, props.delay)
}

function hide() {
  clearTimer()
  visible.value = false
}

// An external anchor lets a list share one tooltip without wrapping its buttons.
watch(() => [props.anchor, props.disabled, props.delay] as const, () => {
  hide()
  if (props.anchor) scheduleShow()
}, { immediate: true })

watch(() => visible.value || pending.value, (active, _, onCleanup) => {
  if (!active || typeof window === 'undefined') return
  function onKey(event: KeyboardEvent) {
    if (event.key === 'Escape') hide()
  }
  function onScroll(event: Event) {
    const anchor = props.anchor ?? triggerRef.value
    if (event.target instanceof Element && !event.target.contains(anchor)) return
    // Focusing an off-screen item also scrolls its container into view.
    if (anchor?.contains(document.activeElement)) updatePosition()
    else hide()
  }
  window.addEventListener('keydown', onKey, true)
  window.addEventListener('scroll', onScroll, true)
  window.addEventListener('resize', hide)
  onCleanup(() => {
    window.removeEventListener('keydown', onKey, true)
    window.removeEventListener('scroll', onScroll, true)
    window.removeEventListener('resize', hide)
  })
}, { immediate: true })

onBeforeUnmount(clearTimer)
</script>
