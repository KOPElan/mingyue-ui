<template>
  <div v-if="open" class="my-sidebar-backdrop" aria-hidden="true" @click="closeDrawer" />
  <aside
    ref="panel"
    class="my-sidebar"
    :data-side="side"
    :data-collapsed="collapsed ? 'true' : 'false'"
    :data-compact="compact || undefined"
    :data-drawer="isDrawer ? 'true' : 'false'"
    :data-open="hidden ? 'false' : 'true'"
    :inert="hidden || undefined"
    :tabindex="open ? -1 : undefined"
    :style="{ '--my-sidebar-w': compact ? collapsedWidth : width }"
    v-bind="$attrs"
  >
    <slot />
  </aside>
</template>

<script setup lang="ts">
import { computed, inject, ref, watch, type Ref } from 'vue'
import { breakpoints, type Breakpoint } from '../composables/useBreakpoint'
import { useModalFocus } from '../composables/useModalFocus'

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    side?: 'left' | 'right'
    collapsed?: boolean
    collapsedWidth?: string
    width?: string
    drawer?: boolean
    drawerBelow?: string
    mobileOpen?: boolean
  }>(),
  {
    side: 'left',
    collapsed: false,
    width: '240px',
    drawer: false,
    mobileOpen: false,
  },
)

const emit = defineEmits<{
  'update:collapsed': [value: boolean]
  'update:mobileOpen': [value: boolean]
  breakpoint: [narrow: boolean]
}>()

const narrow = ref(false)
watch(() => props.drawerBelow, (limit, _, onCleanup) => {
  const width = limit && Object.hasOwn(breakpoints, limit) ? breakpoints[limit as Breakpoint] : limit
  const media = width && typeof window !== 'undefined' && window.matchMedia?.(`(width < ${width})`)
  narrow.value = media ? media.matches : false
  if (!media) return
  function change(event: MediaQueryListEvent) {
    narrow.value = event.matches
    emit('breakpoint', event.matches)
  }
  media.addEventListener('change', change)
  onCleanup(() => media.removeEventListener('change', change))
}, { immediate: true })

const isDrawer = computed(() => props.drawer || narrow.value)
const open = computed(() => isDrawer.value && props.mobileOpen)
const compact = computed(() => !isDrawer.value && props.collapsed && Boolean(props.collapsedWidth))
const hidden = computed(() => isDrawer.value ? !open.value : props.collapsed && !compact.value)
function closeDrawer() {
  emit('update:mobileOpen', false)
}
watch(isDrawer, (drawer) => {
  if (!drawer && props.mobileOpen) closeDrawer()
})

const panel = ref<HTMLElement | null>(null)
const activePanel = ref<HTMLElement | null>(null)
const drawers = inject<Ref<number> | null>('mySplitDrawerCount', null)
useModalFocus(activePanel, closeDrawer)
watch([open, panel], ([visible, element], _, onCleanup) => {
  if (!visible || !element) return
  activePanel.value = element
  if (drawers) drawers.value++
  onCleanup(() => {
    if (drawers) drawers.value--
    activePanel.value = null
  })
}, { flush: 'post' })
</script>
