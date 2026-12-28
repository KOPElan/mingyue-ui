<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="my-modal-backdrop"
      style="align-items: flex-start; padding-top: 14vh;"
      @click.self="close"
    >
      <div
        v-my-glass
        class="my-glass my-glass-popover"
        role="dialog"
        aria-modal="true"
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
            ref="inputRef"
            v-model="query"
            type="text"
            :placeholder="placeholder"
            style="flex: 1; min-width: 0; border: 0; outline: none; background: transparent; color: var(--my-fg); font-family: inherit; font-size: 0.875rem;"
            @keydown="onInputKeydown"
          />
          <kbd class="my-kbd">ESC</kbd>
        </div>

        <div style="max-height: 20rem; overflow-y: auto; padding: 0.5rem;">
          <div v-if="filtered.length === 0" class="my-empty" style="padding: 2rem 1rem;">
            {{ emptyText }}
          </div>
          <button
            v-for="(item, idx) in filtered"
            :key="item.id"
            type="button"
            class="my-menu-item"
            :style="{
              padding: '0.5625rem 0.75rem',
              borderRadius: '0.75rem',
              background: idx === activeIndex ? 'var(--my-canvas-row-hover)' : undefined,
            }"
            @mouseenter="activeIndex = idx"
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
  </Teleport>
</template>

<script setup lang="ts">
import { useLocaleText } from '../composables/locale'
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { refreshAllLiquidGlass } from '@mingyue-ui/core'
import { vMyGlass } from '../directives/vMyGlass'

export interface MyCommandItem {
  id: string
  title: string
  subtitle?: string
  badge?: string
  keywords?: string[]
}

const props = withDefaults(
  defineProps<{
    open: boolean
    items: MyCommandItem[]
    placeholder?: string
    emptyText?: string
    hotkey?: boolean
  }>(),
  {
    placeholder: 'Search commands or apps…',
    hotkey: true,
  },
)
const emptyText = useLocaleText(() => props.emptyText, 'noMatches', 'No matching results')

const emit = defineEmits<{
  'update:open': [value: boolean]
  select: [item: MyCommandItem]
}>()

const query = ref('')
const activeIndex = ref(0)
const inputRef = ref<HTMLInputElement | null>(null)

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return props.items
  return props.items.filter((item) => {
    const haystack = [item.title, item.subtitle ?? '', item.badge ?? '', ...(item.keywords ?? [])]
      .join(' ')
      .toLowerCase()
    return haystack.includes(q)
  })
})

watch(filtered, (list) => {
  activeIndex.value = list.length > 0 ? Math.min(activeIndex.value, list.length - 1) : 0
})

function close() {
  emit('update:open', false)
  query.value = ''
  activeIndex.value = 0
}

function activate(item: MyCommandItem) {
  emit('select', item)
  close()
}

function onInputKeydown(e: KeyboardEvent) {
  if (e.isComposing) return
  if (e.key === 'Escape') {
    e.preventDefault()
    close()
  } else if (e.key === 'ArrowDown') {
    e.preventDefault()
    if (filtered.value.length > 0) {
      activeIndex.value = (activeIndex.value + 1) % filtered.value.length
    }
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    if (filtered.value.length > 0) {
      activeIndex.value = (activeIndex.value - 1 + filtered.value.length) % filtered.value.length
    }
  } else if (e.key === 'Enter') {
    const chosen = filtered.value[activeIndex.value]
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

watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      await nextTick()
      inputRef.value?.focus()
      refreshAllLiquidGlass()
    } else {
      query.value = ''
      activeIndex.value = 0
    }
  },
)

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
