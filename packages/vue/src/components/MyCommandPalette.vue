<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="my-modal-backdrop"
      style="align-items: flex-start; padding-top: 14vh;"
      @click.self="close"
    >
      <div
        ref="dialog"
        v-my-glass
        class="my-glass my-glass-popover"
        role="dialog"
        aria-modal="true"
        :aria-label="placeholder"
        style="width: min(560px, 100%); border-radius: var(--my-radius-xl); overflow: hidden;"
      >
        <div
          style="display: flex; align-items: center; gap: 0.625rem; padding: 0.875rem 1rem; border-bottom: 1px solid var(--my-canvas-border);"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            class="my-accent-text"
            style="flex-shrink: 0;"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            v-model="query"
            type="text"
            role="combobox"
            autocomplete="off"
            aria-autocomplete="list"
            aria-expanded="true"
            :aria-label="placeholder"
            :aria-controls="listId"
            :aria-activedescendant="activeId == null ? undefined : optionId(activeId)"
            :placeholder="placeholder"
            style="flex: 1; min-width: 0; border: 0; outline: none; background: transparent; color: var(--my-fg); font-family: inherit; font-size: 0.875rem;"
            @keydown="onInputKeydown"
          />
          <span v-if="loading" role="status" class="my-menu-label" style="display: flex; align-items: center; gap: 0.375rem; max-width: 40%; padding: 0;">
            <span class="my-spinner" data-size="sm" aria-hidden="true" />
            <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">{{ loadingText }}</span>
          </span>
          <kbd class="my-kbd">ESC</kbd>
        </div>

        <div style="max-height: 20rem; overflow-y: auto; padding: 0.5rem;">
          <div v-if="!loading && !visibleItems.length" role="status" class="my-empty" style="padding: 2rem 1rem;">
            {{ emptyText }}
          </div>
          <div :id="listId" role="listbox" :aria-label="placeholder" :aria-busy="loading">
            <div
              v-for="[group, entries] in groups"
              :key="group"
              :role="group ? 'group' : 'presentation'"
              :aria-label="group || undefined"
            >
              <div v-if="group" class="my-menu-label" aria-hidden="true">{{ group }}</div>
              <button
                v-for="item in entries"
                :id="optionId(item.id)"
                :key="item.id"
                type="button"
                role="option"
                tabindex="-1"
                :aria-selected="item.id === activeId"
                class="my-menu-item"
                :style="{
                  padding: '0.5625rem 0.75rem',
                  borderRadius: '0.75rem',
                  background: item.id === activeId ? 'var(--my-canvas-row-hover)' : undefined,
                }"
                @mousedown.prevent
                @mousemove="activeId = item.id"
                @click="activate(item)"
              >
                <span class="my-menu-item-main" style="flex: 1;">
                  <slot name="item-icon" :item="item" />
                  <span style="display: flex; flex-direction: column; min-width: 0; flex: 1;">
                    <span style="font-size: 0.84rem; font-weight: 500; color: var(--my-fg); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                      {{ item.title }}
                    </span>
                    <span
                      v-if="item.subtitle"
                      style="font-size: 0.72rem; color: var(--my-fg-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;"
                    >
                      {{ item.subtitle }}
                    </span>
                  </span>
                </span>
                <span v-if="item.badge" class="my-badge">{{ item.badge }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { useLocaleText } from '../composables/locale'
import { computed, onMounted, onUnmounted, ref, useId, watch } from 'vue'
import { refreshAllLiquidGlass } from '@mingyue-ui/core'
import { useModalFocus } from '../composables/useModalFocus'
import { vMyGlass } from '../directives/vMyGlass'

export interface MyCommandItem {
  id: string
  title: string
  subtitle?: string
  badge?: string
  keywords?: string[]
  group?: string
}

const props = withDefaults(
  defineProps<{
    open: boolean
    items: MyCommandItem[]
    placeholder?: string
    emptyText?: string
    filterable?: boolean
    loading?: boolean
    loadingText?: string
    hotkey?: boolean
  }>(),
  {
    placeholder: 'Search commands or apps…',
    filterable: true,
    hotkey: true,
  },
)
const emptyText = useLocaleText(() => props.emptyText, 'noMatches', 'No matching results')
const loadingText = useLocaleText(() => props.loadingText, 'loading', 'Loading')

const emit = defineEmits<{
  'update:open': [value: boolean]
  select: [item: MyCommandItem]
}>()

const query = defineModel<string>('query', { default: '' })
const activeId = ref<string>()
const dialog = ref<HTMLElement | null>(null)
const listId = useId()
const optionId = (id: string) => `${listId}-${encodeURIComponent(id)}`

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!props.filterable || !q) return props.items
  return props.items.filter((item) => {
    const haystack = [item.title, item.subtitle ?? '', item.badge ?? '', ...(item.keywords ?? [])]
      .join(' ')
      .toLowerCase()
    return haystack.includes(q)
  })
})

const groups = computed(() => {
  const sections = new Map<string, MyCommandItem[]>()
  for (const item of filtered.value) {
    const name = item.group ?? ''
    const section = sections.get(name)
    if (section) section.push(item)
    else sections.set(name, [item])
  }
  return sections
})

// Navigate in rendered order, retaining the selection when new results arrive.
const visibleItems = computed(() => Array.from(groups.value.values()).flat())
watch([visibleItems, query], ([items, current], [, previous]) => {
  if (current !== previous || !items.some(item => item.id === activeId.value)) {
    activeId.value = items[0]?.id
  }
}, { immediate: true })

watch([activeId, visibleItems], () => {
  if (dialog.value && activeId.value != null) {
    document.getElementById(optionId(activeId.value))?.scrollIntoView?.({ block: 'nearest' })
  }
}, { flush: 'post' })

function close() {
  emit('update:open', false)
}

function activate(item: MyCommandItem) {
  emit('select', item)
  close()
}

function onInputKeydown(e: KeyboardEvent) {
  if (e.isComposing || e.defaultPrevented) return
  const items = visibleItems.value
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault()
    if (!items.length) return
    const index = items.findIndex(item => item.id === activeId.value)
    const step = e.key === 'ArrowDown' ? 1 : -1
    activeId.value = items[(index + step + items.length) % items.length]?.id
  } else if (e.key === 'Enter' && !e.repeat) {
    const chosen = items.find(item => item.id === activeId.value)
    if (chosen) {
      e.preventDefault()
      activate(chosen)
    }
  }
}

function onGlobalKeydown(e: KeyboardEvent) {
  if (!props.hotkey || e.isComposing || e.defaultPrevented) return
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    emit('update:open', !props.open)
  }
}

useModalFocus(dialog, close, onGlobalKeydown)
watch(dialog, panel => {
  if (panel) refreshAllLiquidGlass()
}, { flush: 'post' })
watch(() => props.open, open => {
  if (!open) {
    query.value = ''
    activeId.value = visibleItems.value[0]?.id
  }
})

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', onGlobalKeydown)
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', onGlobalKeydown)
  }
})
</script>
