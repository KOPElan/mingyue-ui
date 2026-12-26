<template>
  <span ref="triggerEl" style="display: inline-flex;" @click="toggle">
    <slot name="trigger" :open="open" />
  </span>
  <Teleport to="body">
    <div
      v-if="open"
      ref="panelEl"
      class="my-popover"
      :style="panelStyle"
      @click.stop
    >
      <slot :close="close" />
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'

export type MyPopoverPlacement = 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'

const props = withDefaults(
  defineProps<{
    open: boolean
    placement?: MyPopoverPlacement
    offset?: number
  }>(),
  {
    placement: 'bottom-start',
    offset: 8,
  },
)

const emit = defineEmits<{
  'update:open': [value: boolean]
}>()

const triggerEl = ref<HTMLElement | null>(null)
const panelEl = ref<HTMLElement | null>(null)
const coords = ref({ top: 0, left: 0 })

const panelStyle = computed(() => ({
  position: 'fixed' as const,
  top: `${coords.value.top}px`,
  left: `${coords.value.left}px`,
  zIndex: 140,
}))

function updatePosition() {
  const trigger = triggerEl.value
  const panel = panelEl.value
  if (!trigger || !panel) return
  const tr = trigger.getBoundingClientRect()
  const pr = panel.getBoundingClientRect()
  const vw = window.innerWidth
  const vh = window.innerHeight

  let top = props.placement.startsWith('top') ? tr.top - pr.height - props.offset : tr.bottom + props.offset
  let left = props.placement.endsWith('end') ? tr.right - pr.width : tr.left

  top = Math.max(8, Math.min(vh - pr.height - 8, top))
  left = Math.max(8, Math.min(vw - pr.width - 8, left))
  coords.value = { top, left }
}

function toggle() {
  emit('update:open', !props.open)
}

function close() {
  emit('update:open', false)
}

function onPointerDown(e: MouseEvent) {
  if (!props.open) return
  const target = e.target as Node
  if (triggerEl.value?.contains(target) || panelEl.value?.contains(target)) return
  close()
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.open) close()
}

function onViewportChange() {
  if (props.open) updatePosition()
}

watch(
  () => props.open,
  (isOpen) => {
    if (typeof document === 'undefined') return
    if (isOpen) {
      document.addEventListener('mousedown', onPointerDown)
      document.addEventListener('keydown', onKeydown)
      window.addEventListener('resize', onViewportChange)
      window.addEventListener('scroll', onViewportChange, true)
      void nextTick(updatePosition)
    } else {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeydown)
      window.removeEventListener('resize', onViewportChange)
      window.removeEventListener('scroll', onViewportChange, true)
    }
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.removeEventListener('mousedown', onPointerDown)
    document.removeEventListener('keydown', onKeydown)
    window.removeEventListener('resize', onViewportChange)
    window.removeEventListener('scroll', onViewportChange, true)
  }
})
</script>
