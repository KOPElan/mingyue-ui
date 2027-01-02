<template>
  <span ref="triggerWrapRef" style="position: relative; display: inline-flex;">
    <button
      type="button"
      v-my-glass="variant === 'glass'"
      :class="variant === 'glass' ? 'my-glass my-pill' : 'my-btn'"
      :data-variant="variant === 'glass' ? undefined : variant"
      :data-size="variant === 'glass' ? undefined : compact ? 'icon-xs' : 'icon-sm'"
      :style="
        variant === 'glass'
          ? {
              position: 'relative',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: compact ? '28px' : '36px',
              height: compact ? '28px' : '36px',
              padding: 0,
              border: 0,
              color: 'var(--my-ctrl-text)',
              cursor: 'pointer',
            }
          : { position: 'relative' }
      "
      :title="title"
      :aria-label="title"
      aria-haspopup="dialog"
      :aria-expanded="open ? 'true' : 'false'"
      @click="toggle"
    >
      <slot name="icon">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </svg>
      </slot>
      <span v-if="effectiveUnread > 0" class="my-notify-badge">
        {{ badgeText }}
      </span>
    </button>

    <Teleport to="body">
      <div
        v-if="open"
        ref="panelRef"
        v-my-glass
        class="my-glass my-glass-popover my-notify-panel"
        role="dialog"
        :aria-label="title"
        :style="{ width }"
      >
        <div
          style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem; padding: 0.75rem 1rem; border-bottom: 1px solid var(--my-canvas-border);"
        >
          <div style="display: inline-flex; align-items: center; gap: 0.5rem; min-width: 0;">
            <span style="font-size: 0.875rem; font-weight: 600;">{{ title }}</span>
            <span v-if="effectiveUnread > 0" class="my-badge" data-tone="danger">
              {{ effectiveUnread }}
            </span>
          </div>
          <div style="display: inline-flex; flex-wrap: wrap; align-items: center; gap: 0.25rem;">
            <button
              v-if="effectiveUnread > 0"
              type="button"
              class="my-btn"
              data-variant="ghost"
              data-size="xs"
              @click="emit('mark-all-read')"
            >
              {{ markAllLabel }}
            </button>
            <button
              v-if="items.length > 0"
              type="button"
              class="my-btn"
              data-variant="ghost"
              data-size="xs"
              @click="emit('clear')"
            >
              {{ clearLabel }}
            </button>
          </div>
        </div>

        <div class="my-notify-list">
          <div v-if="items.length === 0" class="my-empty" style="padding: 2rem 1rem;">
            {{ emptyText }}
          </div>

          <div
            v-for="item in items"
            :key="String(item.id)"
            class="my-notify-item"
            :data-unread="!item.read ? 'true' : undefined"
            :data-clickable="item.clickable ? 'true' : undefined"
            :role="item.clickable ? 'button' : undefined"
            :tabindex="item.clickable ? 0 : undefined"
            @click="onItemClick(item)"
            @keydown.enter="onItemClick(item)"
          >
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;">
              <div style="display: inline-flex; align-items: center; gap: 0.5rem; min-width: 0;">
                <span class="my-notify-dot" :data-level="item.level || 'info'" />
                <span style="font-size: 0.8125rem; font-weight: 600; color: var(--my-fg); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                  {{ item.title }}
                </span>
              </div>
              <div style="display: inline-flex; align-items: center; gap: 0.25rem; flex-shrink: 0;">
                <span v-if="item.time" style="font-size: 0.6875rem; font-family: var(--my-font-mono); color: var(--my-fg-subtle);">
                  {{ item.time }}
                </span>
                <svg v-if="item.clickable" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--my-fg-subtle);" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </div>
            </div>
            <p v-if="item.message" class="my-notify-msg">{{ item.message }}</p>
          </div>
        </div>

        <div
          v-if="$slots.footer"
          style="padding: 0.625rem 1rem; border-top: 1px solid var(--my-canvas-border); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem; font-size: 0.75rem;"
        >
          <slot name="footer" :close="close" />
        </div>
      </div>
    </Teleport>
  </span>
</template>

<script setup lang="ts">
import { useLocaleText } from '../composables/locale'
import { computed, ref, watch } from 'vue'
import { refreshAllLiquidGlass } from '@mingyue-ui/core'
import { vMyGlass } from '../directives/vMyGlass'

export type MyNotificationLevel = 'info' | 'success' | 'warning' | 'danger'

export interface MyNotificationItem {
  id: string | number
  title: string
  message?: string
  time?: string
  level?: MyNotificationLevel
  read?: boolean
  clickable?: boolean
}

const props = withDefaults(
  defineProps<{
    items: MyNotificationItem[]
    unreadCount?: number
    title?: string
    emptyText?: string
    markAllLabel?: string
    clearLabel?: string
    variant?: 'ghost' | 'secondary' | 'glass'
    compact?: boolean
    width?: string
  }>(),
  {
    unreadCount: undefined,
    variant: 'ghost',
    compact: false,
    width: '360px',
  },
)
const title = useLocaleText(() => props.title, 'notifications')
const emptyText = useLocaleText(() => props.emptyText, 'noNotifications')
const markAllLabel = useLocaleText(() => props.markAllLabel, 'read')
const clearLabel = useLocaleText(() => props.clearLabel, 'clear')

const emit = defineEmits<{
  select: [item: MyNotificationItem]
  'mark-all-read': []
  clear: []
  'open-change': [open: boolean]
}>()

const open = ref(false)
const triggerWrapRef = ref<HTMLElement | null>(null)
const panelRef = ref<HTMLElement | null>(null)

const effectiveUnread = computed(() => {
  if (props.unreadCount !== undefined) return Math.max(0, props.unreadCount)
  return props.items.filter((i) => !i.read).length
})

const badgeText = computed(() => (effectiveUnread.value > 99 ? '99+' : String(effectiveUnread.value)))

function updatePos() {
  const panel = panelRef.value
  const trigger = triggerWrapRef.value
  if (!panel || !trigger) return

  const viewport = window.visualViewport
  const x = viewport?.offsetLeft ?? 0
  const y = viewport?.offsetTop ?? 0
  const styles = getComputedStyle(panel)
  const inset = (side: string) => 12 + (parseFloat(styles.getPropertyValue(`--my-safe-${side}`)) || 0)
  const left = x + inset('left')
  const right = x + (viewport?.width ?? window.innerWidth) - inset('right')
  const top = y + inset('top')
  const bottom = y + (viewport?.height ?? window.innerHeight) - inset('bottom')
  const anchor = trigger.getBoundingClientRect()
  const below = Math.max(top, anchor.bottom + 10)
  const above = Math.min(bottom, anchor.top - 10)
  const spaceBelow = bottom - below
  const spaceAbove = above - top

  // Constrain before measuring so rem, percentage and custom widths follow the same rules.
  panel.style.maxWidth = `${Math.max(0, right - left)}px`
  panel.style.maxHeight = `${Math.max(0, spaceAbove, spaceBelow)}px`
  const { width, height } = panel.getBoundingClientRect()
  const flip = height > spaceBelow && spaceAbove > spaceBelow
  panel.style.left = `${Math.max(left, Math.min(anchor.right, right) - width)}px`
  panel.style.top = `${flip ? Math.max(top, above - height) : below}px`
}

function close() {
  if (!open.value) return
  open.value = false
  emit('open-change', false)
}

function toggle() {
  open.value = !open.value
  emit('open-change', open.value)
}

function onItemClick(item: MyNotificationItem) {
  if (!item.clickable) return
  emit('select', item)
  close()
}

function onPointerDown(e: MouseEvent) {
  if (!open.value) return
  const t = e.target as Node
  if (triggerWrapRef.value?.contains(t) || panelRef.value?.contains(t)) return
  close()
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) close()
}

function onScroll(event: Event) {
  if (event.target instanceof Node && panelRef.value?.contains(event.target)) return
  updatePos()
}

watch(panelRef, (panel, _, cleanup) => {
  if (!panel) return
  updatePos()
  refreshAllLiquidGlass()
  const viewport = window.visualViewport
  const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updatePos) : null
  observer?.observe(panel)
  if (triggerWrapRef.value) observer?.observe(triggerWrapRef.value)
  document.addEventListener('mousedown', onPointerDown)
  document.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', updatePos)
  window.addEventListener('scroll', onScroll, true)
  viewport?.addEventListener('resize', updatePos)
  viewport?.addEventListener('scroll', updatePos)
  cleanup(() => {
    observer?.disconnect()
    document.removeEventListener('mousedown', onPointerDown)
    document.removeEventListener('keydown', onKeydown)
    window.removeEventListener('resize', updatePos)
    window.removeEventListener('scroll', onScroll, true)
    viewport?.removeEventListener('resize', updatePos)
    viewport?.removeEventListener('scroll', updatePos)
  })
}, { flush: 'post' })
</script>

<style scoped>
.my-notify-panel {
  position: fixed;
  z-index: 155;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  overflow: auto;
  overflow-wrap: anywhere;
  border-radius: var(--my-radius-xl);
  background-color: rgba(var(--my-lg-tint-rgb), max(0.94, var(--my-lg-popover-alpha)));
}
.my-notify-panel > :not(.my-notify-list) { flex: none; }
.my-notify-list { min-height: 4rem; overscroll-behavior: contain; }
@media (prefers-reduced-transparency: reduce) {
  .my-notify-panel { background-color: rgb(var(--my-lg-tint-rgb)); }
}
</style>
