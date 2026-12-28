<template>
  <MyPopover v-model:open="open" :placement="placement" :offset="offset">
    <template #trigger>
      <span ref="anchor" style="display: inline-flex" @keydown="onTriggerKey">
        <slot name="trigger" :open="open" />
      </span>
    </template>
    <div
      ref="panel"
      :role="info ? 'group' : 'menu'"
      :aria-label="label"
      class="my-menu-panel"
      :class="[info ? '' : 'my-menu', panelClass]"
      @keydown="onPanelKey"
      @click.capture="beforeSelect"
      @click="onSelect"
    >
      <slot :close="close">
        <template v-for="item in items" :key="item.id">
          <div v-if="item.divider" class="my-menu-divider" role="separator" />
          <div v-else-if="item.sectionLabel" class="my-menu-label">{{ item.sectionLabel }}</div>
          <div v-else class="my-menu-row">
            <button
              type="button"
              class="my-menu-item"
              role="menuitem"
              :data-tone="item.tone === 'danger' ? 'danger' : undefined"
              :disabled="item.disabled"
              @click="emit('select', item)"
            >
              <span class="my-menu-item-main">
                <slot name="icon" :item="item" />
                <slot name="item" :item="item">{{ item.label }}</slot>
              </span>
              <kbd v-if="item.shortcut" class="my-kbd">{{ item.shortcut }}</kbd>
            </button>
            <slot name="action" :item="item" :close="close" />
          </div>
        </template>
      </slot>
    </div>
  </MyPopover>
</template>

<script setup lang="ts">
import MyPopover, { type MyPopoverPlacement } from './MyPopover.vue'
import { nextTick, ref, watch } from 'vue'

export interface MyMenuItem {
  id: string
  label?: string
  shortcut?: string
  tone?: 'default' | 'danger'
  disabled?: boolean
  divider?: boolean
  sectionLabel?: string
}

withDefaults(defineProps<{
  label?: string
  items?: MyMenuItem[]
  placement?: MyPopoverPlacement
  offset?: number
  panelClass?: string
  info?: boolean
}>(), { placement: 'bottom-start', offset: 8, items: () => [] })

const emit = defineEmits<{ select: [item: MyMenuItem] }>()
const open = defineModel<boolean>('open', { default: false })
const anchor = ref<HTMLElement | null>(null)
const panel = ref<HTMLElement | null>(null)
let startAtEnd = false

function controls() {
  return Array.from(panel.value?.querySelectorAll<HTMLElement>('button:not(:disabled), a[href]') ?? [])
}

function focusTrigger() {
  anchor.value?.querySelector<HTMLElement>('button, a[href]')?.focus({ preventScroll: true })
}

function onTriggerKey(event: KeyboardEvent) {
  if (event.isComposing || event.defaultPrevented || (event.key !== 'ArrowDown' && event.key !== 'ArrowUp')) return
  event.preventDefault()
  startAtEnd = event.key === 'ArrowUp'
  open.value = true
}

function isAction(event: MouseEvent) {
  return event.target instanceof Element && event.target.closest('[role="menuitem"]:not(:disabled)')
}

function beforeSelect(event: MouseEvent) {
  // A dialog may mount during the target's click handler and record the current focus.
  if (isAction(event) && panel.value?.contains(document.activeElement)) focusTrigger()
}

function onSelect(event: MouseEvent) {
  // Keep the item mounted through its own click handler.
  if (isAction(event)) open.value = false
}

function onPanelKey(event: KeyboardEvent) {
  if (event.isComposing || event.defaultPrevented) return
  if (event.key === 'Tab') {
    focusTrigger()
    open.value = false
    return
  }
  const buttons = controls()
  if (!buttons.length) return
  const index = buttons.indexOf(document.activeElement as HTMLElement)
  const destinations: Record<string, number> = {
    Home: 0,
    End: buttons.length - 1,
    ArrowDown: (index + 1) % buttons.length,
    ArrowUp: (index + buttons.length - 1) % buttons.length,
  }
  const next = destinations[event.key]
  if (next === undefined) return
  event.preventDefault()
  buttons[next]?.focus()
}

function close() {
  open.value = false
}

watch(panel, element => {
  if (!element) return
  void nextTick(() => {
    if (open.value && element === panel.value && anchor.value?.contains(document.activeElement)) {
      controls().at(startAtEnd ? -1 : 0)?.focus({ preventScroll: true })
    }
    startAtEnd = false
  })
})
</script>
