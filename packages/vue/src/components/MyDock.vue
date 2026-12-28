<template>
  <!-- Bottom reveal hot zone when autoHide is active -->
  <button
    v-if="autoHide && !visible && !inline"
    type="button"
    :aria-label="expandLabel"
    style="position: fixed; bottom: 0; left: 0; right: 0; height: 20px; z-index: 40; display: flex; align-items: flex-end; justify-content: center; padding-bottom: 6px; border: 0; background: transparent; cursor: pointer;"
    @mouseenter="reveal"
    @click="expand"
  >
    <span
      class="my-dock-reveal-bar"
      style="width: 80px; height: 4px; border-radius: 9999px;"
    />
  </button>

  <div
    ref="wrapper"
    class="my-dock-wrapper"
    :data-inline="inline || undefined"
    :inert="!visible || undefined"
    :style="{
      transform: inline ? undefined : visible ? 'translateX(-50%) translateY(0)' : 'translateX(-50%) translateY(calc(100% + 2rem))',
      opacity: visible ? 1 : 0,
      pointerEvents: visible ? 'auto' : 'none',
    }"
    @focusin="cancelHide"
    @focusout="scheduleHide"
    @mouseenter="cancelHide"
    @mouseleave="scheduleHide"
  >
    <nav ref="nav" v-my-glass class="my-glass my-pill my-dock" :aria-label="ariaLabel">
      <template v-for="item in visibleItems" :key="item.id">
        <div class="my-dock-entry">
          <button
            type="button"
            class="my-dock-item"
            :aria-label="item.title"
            :draggable="item.draggable"
            :class="item.class"
            @dragstart="startDrag($event, item)"
            @dragover="emit('item-dragover', $event, item)"
            @drop="emit('item-drop', $event, item)"
            @dragend="emit('item-dragend', $event, item)"
            @mouseenter="showTooltip($event, item.title)"
            @focus="showTooltip($event, item.title)"
            @mouseleave="hideTooltip"
            @blur="hideTooltip"
            @click="select(item)"
          >
            <span
              class="my-dock-tile"
              :class="{ 'my-dock-util-tile': item.util }"
              :data-active="item.util && item.active ? 'true' : undefined"
              :style="item.background ? { background: item.background } : undefined"
            >
              <slot name="item-icon" :item="item">
                <span style="font-size: 0.75rem; font-weight: 700;">{{ item.title.slice(0, 1) }}</span>
              </slot>
            </span>
            <span
              v-if="item.badge !== undefined && item.badge !== '' && item.badge !== 0"
              class="my-dock-badge"
            >
              {{ item.badge }}
            </span>
            <span v-if="item.active" class="my-dock-dot" />
          </button>
          <slot name="item-action" :item="item" />
        </div>
        <span v-if="item.dividerAfter" class="my-dock-divider" />
      </template>

      <MyMenu
        v-if="overflowItems.length"
        v-model:open="overflowOpen"
        :label="moreLabel"
        placement="top-end"
        :offset="12"
        panel-class="my-dock-menu"
      >
        <template #trigger>
          <button
            type="button"
            class="my-dock-item"
            :aria-label="moreLabel"
            aria-haspopup="menu"
            :aria-expanded="overflowOpen"
            @mouseenter="showTooltip($event, moreLabel)"
            @mouseleave="hideTooltip"
            @blur="hideTooltip"
          >
            <span class="my-dock-tile my-dock-util-tile" :data-active="overflowOpen || hasActiveOverflow || undefined">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />
              </svg>
            </span>
            <span class="my-dock-badge" style="background: var(--my-accent-top);">{{ overflowItems.length }}</span>
            <span v-if="hasActiveOverflow" class="my-dock-dot" />
          </button>
        </template>
        <div v-for="item in overflowItems" :key="item.id" class="my-menu-row">
          <button type="button" role="menuitem" class="my-menu-item" @click="select(item)">
            <span class="my-menu-item-main">
              <slot name="overflow-icon" :item="item">
                <slot name="item-icon" :item="item">{{ item.title.slice(0, 1) }}</slot>
              </slot>
              <span class="my-dock-menu-title">{{ item.title }}</span>
            </span>
            <span v-if="item.active" class="my-accent-dot" style="width: 6px; height: 6px; border-radius: 50%;" />
          </button>
          <slot name="overflow-action" :item="item" />
        </div>
      </MyMenu>

      <div v-if="$slots.trailing" ref="trailing" class="my-dock-trailing">
        <slot name="trailing" />
      </div>
    </nav>
  </div>

  <!-- Teleported hover tooltip -->
  <Teleport to="body">
    <div
      v-if="tooltip.visible"
      class="my-popover"
      role="tooltip"
      :style="{
        position: 'fixed',
        top: `${tooltip.top}px`,
        left: `${tooltip.left}px`,
        transform: 'translate(-50%, -100%)',
        padding: '0.25rem 0.625rem',
        borderRadius: '0.5rem',
        fontSize: '0.75rem',
        fontWeight: 500,
        whiteSpace: 'nowrap',
        pointerEvents: 'none',
        zIndex: 170,
      }"
    >
      {{ tooltip.text }}
    </div>
  </Teleport>

</template>

<script setup lang="ts">
import { useLocaleText } from '../composables/locale'
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { vMyGlass } from '../directives/vMyGlass'
import MyMenu from './MyMenu.vue'

export interface MyDockItem {
  id: string
  title: string
  active?: boolean
  badge?: number | string
  background?: string
  util?: boolean
  dividerAfter?: boolean
  draggable?: boolean
  class?: string
}

const props = withDefaults(
  defineProps<{
    items: MyDockItem[]
    autoHide?: boolean
    maxVisible?: number
    inline?: boolean
    fit?: boolean
    tooltip?: boolean
    ariaLabel?: string
    moreLabel?: string
    expandLabel?: string
    visible?: boolean
  }>(),
  {
    autoHide: false,
    maxVisible: 0,
    tooltip: true,
    visible: undefined,
  },
)
const ariaLabel = useLocaleText(() => props.ariaLabel, 'dock', 'Dock')
const moreLabel = useLocaleText(() => props.moreLabel, 'moreApps', 'More apps')
const expandLabel = useLocaleText(() => props.expandLabel, 'expandDock', 'Expand Dock')

const emit = defineEmits<{
  select: [item: MyDockItem]
  'update:visible': [value: boolean]
  'item-dragstart': [event: DragEvent, item: MyDockItem]
  'item-dragover': [event: DragEvent, item: MyDockItem]
  'item-drop': [event: DragEvent, item: MyDockItem]
  'item-dragend': [event: DragEvent, item: MyDockItem]
}>()

const revealed = ref(false)
const overflowOpen = defineModel<boolean>('overflowOpen', { default: false })
const wrapper = ref<HTMLElement>()
const nav = ref<HTMLElement>()
const trailing = ref<HTMLElement>()
const fitLimit = ref(Infinity)
let observer: ResizeObserver | undefined
const tooltip = reactive({ visible: false, text: '', top: 0, left: 0 })

let hideTimer: ReturnType<typeof setTimeout> | null = null

const visible = computed(() => props.visible ?? (!props.autoHide || revealed.value || overflowOpen.value))
const limit = computed(() => Math.min(props.maxVisible > 0 ? props.maxVisible : Infinity, props.fit ? fitLimit.value : Infinity))
const visibleItems = computed(() => props.items.slice(0, limit.value))
const overflowItems = computed(() => props.items.slice(limit.value))
const hasActiveOverflow = computed(() => overflowItems.value.some(item => item.active))

// Measure the unscaled button, not the tile that moves on hover. Reserve the
// overflow trigger only if the whole list cannot fit.
function measure() {
  if (!props.fit || !nav.value) return
  const el = nav.value
  const css = getComputedStyle(el)
  const gap = css.columnGap === 'normal' || !css.columnGap ? 8 : parseFloat(css.columnGap)
  const size = el.querySelector<HTMLElement>('.my-dock-item')?.offsetWidth || 42
  const padding = parseFloat(css.paddingLeft) + parseFloat(css.paddingRight)
  const edge = (Number.isFinite(padding) ? padding : 24) + el.offsetWidth - el.clientWidth
  const available = window.innerWidth - 24
  const width = available - edge - (trailing.value ? trailing.value.offsetWidth + gap : 0)
  const divider = el.querySelector<HTMLElement>('.my-dock-divider')
  const dividerWidth = divider
    ? divider.offsetWidth + (parseFloat(getComputedStyle(divider).marginLeft) || 0) * 2
    : 5
  let used = 0
  let count = 0
  for (const item of props.items) {
    used += (count ? gap : 0) + size + (item.dividerAfter ? dividerWidth + gap : 0)
    const more = count + 1 < props.items.length ? gap + size : 0
    if (used + more > width) break
    count++
  }
  fitLimit.value = count
}

function reveal() {
  cancelHide()
  revealed.value = true
  emit('update:visible', true)
}

async function expand() {
  reveal()
  await nextTick()
  nav.value?.querySelector('button')?.focus({ preventScroll: true })
}

function cancelHide() {
  if (hideTimer) {
    clearTimeout(hideTimer)
    hideTimer = null
  }
}

function scheduleHide() {
  if (!props.autoHide || overflowOpen.value) return
  cancelHide()
  hideTimer = setTimeout(() => {
    hideTimer = null
    if (wrapper.value?.matches(':hover') || nav.value?.querySelector(':focus-visible') || overflowOpen.value) return
    revealed.value = false
    emit('update:visible', false)
  }, 450)
}

function showTooltip(e: Event, text: string) {
  if (!props.tooltip || overflowOpen.value || !visible.value) return
  const el = e.currentTarget as HTMLElement | null
  if (!el) return
  const r = el.getBoundingClientRect()
  tooltip.text = text
  tooltip.top = r.top - 10
  tooltip.left = r.left + r.width / 2
  tooltip.visible = true
}

function hideTooltip() {
  tooltip.visible = false
}

function startDrag(event: DragEvent, item: MyDockItem) {
  hideTooltip()
  emit('item-dragstart', event, item)
}

function select(item: MyDockItem) {
  hideTooltip()
  overflowOpen.value = false
  emit('select', item)
}

function resize() {
  hideTooltip()
  measure()
}

watch([visible, () => overflowItems.value.length], ([shown, count]) => {
  if (!shown || !count) overflowOpen.value = false
  if (!shown) hideTooltip()
})
watch(overflowOpen, open => {
  if (open) {
    hideTooltip()
    cancelHide()
  } else scheduleHide()
})
watch(() => props.tooltip, hideTooltip)
watch(trailing, (el, prev) => {
  if (prev) observer?.unobserve(prev)
  if (el) observer?.observe(el)
})
watch([() => props.fit, () => props.items.map(item => item.dividerAfter), trailing], measure, { flush: 'post' })
onMounted(() => {
  measure()
  window.addEventListener('resize', resize)
  if (typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver(measure)
    if (nav.value) observer.observe(nav.value)
    if (trailing.value) observer.observe(trailing.value)
  }
})
onBeforeUnmount(() => {
  cancelHide()
  observer?.disconnect()
  window.removeEventListener('resize', resize)
})
</script>

<style scoped>
.my-dock-wrapper {
  width: max-content;
  position: fixed;
  bottom: 1rem;
  left: 50%;
  z-index: 45;
  max-width: calc(100vw - 1.5rem);
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
}
.my-dock-wrapper[data-inline] {
  position: static;
  display: flex;
  max-width: calc(100vw - 1rem);
}
.my-dock-entry, .my-dock-trailing {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: inherit;
  flex-shrink: 0;
}
.my-dock-item[draggable="true"] {
  cursor: grab;
}
.my-dock-item[draggable="true"] .my-dock-tile {
  pointer-events: none;
}
.my-dock-menu-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.my-dock-badge {
  position: absolute;
  top: -0.25rem;
  right: -0.25rem;
  min-width: 1rem;
  height: 1rem;
  padding: 0 0.25rem;
  border-radius: 9999px;
  background: #f43f5e;
  color: #ffffff;
  font-size: 0.625rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  pointer-events: none;
}
</style>
