<template>
  <!-- Bottom reveal hot zone when autoHide is active -->
  <button
    v-if="autoHide && !visible"
    type="button"
    aria-label="Expand Dock"
    style="position: fixed; bottom: 0; left: 0; right: 0; height: 20px; z-index: 40; display: flex; align-items: flex-end; justify-content: center; padding-bottom: 6px; border: 0; background: transparent; cursor: pointer;"
    @mouseenter="reveal"
    @click="reveal"
  >
    <span
      class="my-dock-reveal-bar"
      style="width: 80px; height: 4px; border-radius: 9999px;"
    />
  </button>

  <div
    class="my-dock-wrapper"
    :style="{
      transform: visible ? 'translateX(-50%) translateY(0)' : 'translateX(-50%) translateY(calc(100% + 2rem))',
      opacity: visible ? 1 : 0,
      pointerEvents: visible ? 'auto' : 'none',
    }"
    @mouseenter="cancelHide"
    @mouseleave="scheduleHide"
  >
    <nav v-my-glass class="my-glass my-pill my-dock" aria-label="Dock">
      <template v-for="item in visibleItems" :key="item.id">
        <button
          type="button"
          class="my-dock-item"
          :aria-label="item.title"
          @mouseenter="showTooltip($event, item.title)"
          @focus="showTooltip($event, item.title)"
          @mouseleave="hideTooltip"
          @blur="hideTooltip"
          @click="emit('select', item)"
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
        <span v-if="item.dividerAfter" class="my-dock-divider" />
      </template>

      <button
        v-if="overflowItems.length > 0"
        ref="overflowBtnRef"
        type="button"
        class="my-dock-item"
        aria-label="More apps"
        @mouseenter="showTooltip($event, 'More')"
        @mouseleave="hideTooltip"
        @click.stop="toggleOverflow"
      >
        <span class="my-dock-tile my-dock-util-tile" :data-active="overflowOpen ? 'true' : undefined">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <circle cx="12" cy="12" r="1" />
            <circle cx="19" cy="12" r="1" />
            <circle cx="5" cy="12" r="1" />
          </svg>
        </span>
        <span class="my-dock-badge" style="background: var(--my-accent-top);">
          {{ overflowItems.length }}
        </span>
      </button>

      <slot name="trailing" />
    </nav>
  </div>

  <!-- Teleported hover tooltip -->
  <Teleport to="body">
    <div
      v-if="tooltip.visible"
      class="my-popover"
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

  <!-- Teleported overflow menu -->
  <Teleport to="body">
    <div
      v-if="overflowOpen && overflowItems.length > 0"
      ref="overflowMenuRef"
      v-my-glass
      class="my-glass my-glass-popover my-menu"
      :style="{
        position: 'fixed',
        top: `${overflowPos.top}px`,
        left: `${overflowPos.left}px`,
        transform: 'translate(-50%, -100%)',
        borderRadius: '1rem',
        minWidth: '12rem',
        maxHeight: '55dvh',
        overflowY: 'auto',
        zIndex: 165,
      }"
    >
      <button
        v-for="item in overflowItems"
        :key="item.id"
        type="button"
        class="my-menu-item"
        @click="selectOverflow(item)"
      >
        <span class="my-menu-item-main">
          <slot name="item-icon" :item="item">
            <span style="font-size: 0.72rem; font-weight: 700;">{{ item.title.slice(0, 1) }}</span>
          </slot>
          <span>{{ item.title }}</span>
        </span>
        <span v-if="item.active" class="my-accent-dot" style="width: 6px; height: 6px; border-radius: 9999px;" />
      </button>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, reactive, ref, watch } from 'vue'
import { vMyGlass } from '../directives/vMyGlass'

export interface MyDockItem {
  id: string
  title: string
  active?: boolean
  badge?: number | string
  background?: string
  util?: boolean
  dividerAfter?: boolean
}

const props = withDefaults(
  defineProps<{
    items: MyDockItem[]
    autoHide?: boolean
    maxVisible?: number
  }>(),
  {
    autoHide: false,
    maxVisible: 0,
  },
)

const emit = defineEmits<{
  select: [item: MyDockItem]
}>()

const revealed = ref(false)
const overflowOpen = ref(false)
const overflowBtnRef = ref<HTMLElement | null>(null)
const overflowMenuRef = ref<HTMLElement | null>(null)
const overflowPos = reactive({ top: 0, left: 0 })
const tooltip = reactive({ visible: false, text: '', top: 0, left: 0 })

let hideTimer: ReturnType<typeof setTimeout> | null = null

const visible = computed(() => !props.autoHide || revealed.value || overflowOpen.value)

const visibleItems = computed(() => {
  if (!props.maxVisible || props.maxVisible <= 0 || props.items.length <= props.maxVisible) {
    return props.items
  }
  return props.items.slice(0, props.maxVisible)
})

const overflowItems = computed(() => {
  if (!props.maxVisible || props.maxVisible <= 0 || props.items.length <= props.maxVisible) {
    return []
  }
  return props.items.slice(props.maxVisible)
})

function reveal() {
  cancelHide()
  revealed.value = true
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
    revealed.value = false
  }, 450)
}

function showTooltip(e: Event, text: string) {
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

async function toggleOverflow() {
  overflowOpen.value = !overflowOpen.value
  if (overflowOpen.value) {
    hideTooltip()
    await nextTick()
    const r = overflowBtnRef.value?.getBoundingClientRect()
    if (r) {
      overflowPos.top = r.top - 12
      overflowPos.left = Math.max(108, Math.min(window.innerWidth - 108, r.left + r.width / 2))
    }
  }
}

function selectOverflow(item: MyDockItem) {
  overflowOpen.value = false
  emit('select', item)
}

function onDocPointerDown(e: MouseEvent) {
  if (!overflowOpen.value) return
  const t = e.target as Node
  if (overflowBtnRef.value?.contains(t) || overflowMenuRef.value?.contains(t)) return
  overflowOpen.value = false
}

watch(overflowOpen, (open) => {
  if (typeof document === 'undefined') return
  if (open) {
    document.addEventListener('mousedown', onDocPointerDown)
  } else {
    document.removeEventListener('mousedown', onDocPointerDown)
  }
})

onBeforeUnmount(() => {
  cancelHide()
  if (typeof document !== 'undefined') {
    document.removeEventListener('mousedown', onDocPointerDown)
  }
})
</script>

<style scoped>
.my-dock-wrapper {
  position: fixed;
  bottom: 1rem;
  left: 50%;
  z-index: 45;
  max-width: calc(100vw - 1.5rem);
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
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
