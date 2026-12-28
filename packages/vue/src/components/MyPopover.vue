<template>
  <span v-if="$slots.trigger" ref="triggerEl" style="display: inline-flex;" @click="open = !open">
    <slot name="trigger" :open="open" />
  </span>
  <Teleport to="body">
    <div
      v-if="open"
      ref="panelEl"
      class="my-popover"
      :style="{ position: 'fixed', top: coords.top + 'px', left: coords.left + 'px', zIndex }"
      @click.stop
    >
      <slot :close="close" />
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { registerOverlay } from '../composables/overlayStack'

export type MyPopoverPlacement = 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'
export interface MyPopoverAnchor {
  getBoundingClientRect(): Pick<DOMRect, 'top' | 'bottom' | 'left' | 'right'>
  contextElement?: Element
}

const props = withDefaults(defineProps<{
  placement?: MyPopoverPlacement
  offset?: number
  anchor?: MyPopoverAnchor | null
  flip?: boolean
  zIndex?: number
}>(), { placement: 'bottom-start', offset: 8, flip: true, zIndex: 140 })

const open = defineModel<boolean>('open', { required: true })
const triggerEl = ref<HTMLElement | null>(null)
const panelEl = ref<HTMLElement | null>(null)
const coords = ref({ top: 0, left: 0 })

function updatePosition() {
  const anchor = props.anchor ?? triggerEl.value
  const panel = panelEl.value
  if (!anchor || !panel) return
  const rect = anchor.getBoundingClientRect()
  const { width, height } = panel.getBoundingClientRect()
  const margin = 8
  const above = rect.top - props.offset - margin
  const below = window.innerHeight - rect.bottom - props.offset - margin
  let up = props.placement.startsWith('top')
  if (props.flip && height > (up ? above : below)) up = above > below
  const top = up ? rect.top - props.offset - height : rect.bottom + props.offset
  const left = props.placement.endsWith('end') ? rect.right - width : rect.left
  coords.value = {
    top: Math.max(margin, Math.min(window.innerHeight - height - margin, top)),
    left: Math.max(margin, Math.min(window.innerWidth - width - margin, left)),
  }
}
defineExpose({ updatePosition })

function close() {
  open.value = false
}

watch(panelEl, (panel, _, cleanup) => {
  if (!panel) return
  const { isTop, remove } = registerOverlay(panel)
  function outside(event: MouseEvent) {
    if (!isTop() || !(event.target instanceof Node)) return
    const anchor = props.anchor
    const context = anchor instanceof Element ? anchor : anchor?.contextElement
    if (triggerEl.value?.contains(event.target) || context?.contains(event.target) || panel?.contains(event.target)) return
    close()
  }
  function escape(event: KeyboardEvent) {
    if (!isTop() || event.key !== 'Escape' || event.defaultPrevented) return
    event.stopPropagation()
    if (event.isComposing) return
    event.preventDefault()
    if (panel?.contains(document.activeElement)) {
      triggerEl.value?.querySelector<HTMLElement>('button, a[href], [tabindex]')?.focus({ preventScroll: true })
    }
    close()
  }
  window.addEventListener('keydown', escape, true)
  document.addEventListener('mousedown', outside)
  window.addEventListener('resize', updatePosition)
  window.addEventListener('scroll', updatePosition, true)
  cleanup(() => {
    remove()
    window.removeEventListener('keydown', escape, true)
    document.removeEventListener('mousedown', outside)
    window.removeEventListener('resize', updatePosition)
    window.removeEventListener('scroll', updatePosition, true)
  })
}, { flush: 'sync' })

watch([panelEl, triggerEl, () => props.anchor, () => props.placement, () => props.offset, () => props.flip],
  ([panel, trigger, anchor], _, cleanup) => {
    if (!panel) return
    updatePosition()
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(updatePosition)
    observer.observe(panel)
    const context = anchor instanceof Element ? anchor : anchor?.contextElement ?? trigger
    if (context) observer.observe(context)
    cleanup(() => observer.disconnect())
  }, { flush: 'post' })
</script>
