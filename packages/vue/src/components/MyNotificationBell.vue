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
        class="my-glass my-glass-popover"
        role="dialog"
        :aria-label="title"
        :style="panelStyle"
      >
        <div
          style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; padding: 0.75rem 1rem; border-bottom: 1px solid var(--my-canvas-border);"
        >
          <div style="display: inline-flex; align-items: center; gap: 0.5rem; min-width: 0;">
            <span style="font-size: 0.875rem; font-weight: 600;">{{ title }}</span>
            <span v-if="effectiveUnread > 0" class="my-badge" data-tone="danger">
              {{ effectiveUnread }}
            </span>
          </div>
          <div style="display: inline-flex; align-items: center; gap: 0.25rem;">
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
          style="padding: 0.625rem 1rem; border-top: 1px solid var(--my-canvas-border); display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; font-size: 0.75rem;"
        >
          <slot name="footer" :close="close" />
        </div>
      </div>
    </Teleport>
  </span>
</template>

<script setup lang="ts">
import { useLocaleText } from '../composables/locale'
import { computed, nextTick, onBeforeUnmount, reactive, ref, watch } from 'vue'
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
const coords = reactive({ top: 60, right: 16 })

const effectiveUnread = computed(() => {
  if (props.unreadCount !== undefined) return Math.max(0, props.unreadCount)
  return props.items.filter((i) => !i.read).length
})

const badgeText = computed(() => (effectiveUnread.value > 99 ? '99+' : String(effectiveUnread.value)))

const panelStyle = computed(() => ({
  position: 'fixed' as const,
  top: `${coords.top}px`,
  right: `${coords.right}px`,
  width: `min(${props.width}, calc(100vw - 24px))`,
  borderRadius: 'var(--my-radius-xl)',
  overflow: 'hidden',
  zIndex: 155,
}))

function updatePos() {
  const el = triggerWrapRef.value
  if (!el) return
  const r = el.getBoundingClientRect()
  coords.top = Math.round(r.bottom + 10)
  coords.right = Math.max(12, Math.round(window.innerWidth - r.right))
}

function close() {
  if (!open.value) return
  open.value = false
  emit('open-change', false)
}

function toggle() {
  open.value = !open.value
  emit('open-change', open.value)
  if (open.value) {
    updatePos()
    void nextTick(() => refreshAllLiquidGlass())
  }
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

watch(open, (active) => {
  if (typeof document === 'undefined') return
  if (active) {
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeydown)
    window.addEventListener('resize', updatePos)
  } else {
    document.removeEventListener('mousedown', onPointerDown)
    document.removeEventListener('keydown', onKeydown)
    window.removeEventListener('resize', updatePos)
  }
})

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.removeEventListener('mousedown', onPointerDown)
    document.removeEventListener('keydown', onKeydown)
    window.removeEventListener('resize', updatePos)
  }
})
</script>
