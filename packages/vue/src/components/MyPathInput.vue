<template>
  <div ref="rootRef" style="position: relative; width: 100%;">
    <input
      ref="inputEl"
      v-model="value"
      type="text"
      :id="id"
      :name="name"
      autocomplete="off"
      spellcheck="false"
      class="my-input"
      :class="inputClass"
      :data-size="size"
      :style="{ fontFamily: 'var(--my-font-mono)' }"
      :placeholder="placeholder"
      :required="required"
      :disabled="disabled"
      :data-invalid="invalid ? 'true' : undefined"
      :aria-invalid="invalid || ariaInvalid || undefined"
      :aria-label="ariaLabel"
      :aria-labelledby="ariaLabelledby"
      :aria-describedby="ariaDescribedby"
      @focus="onFocus"
      @blur="onBlur"
      @keydown="onKeydown"
    />

    <Teleport to="body">
      <div
        v-if="open && suggestions.length > 0"
        class="my-popover my-menu"
        role="listbox"
        :style="dropdownStyle"
      >
        <button
          v-for="(item, idx) in suggestions"
          :key="item.path"
          type="button"
          class="my-menu-item"
          role="option"
          :aria-selected="idx === activeIndex ? 'true' : 'false'"
          :style="
            idx === activeIndex
              ? { background: 'var(--my-accent-soft-bg)', color: 'var(--my-accent-soft-text)' }
              : undefined
          "
          @mousedown.prevent="selectSuggestion(item)"
        >
          <span class="my-menu-item-main">
            <svg
              v-if="item.isDir"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fbbf24"
              stroke-width="2"
              style="flex-shrink: 0;"
              aria-hidden="true"
            >
              <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />
            </svg>
            <svg
              v-else
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              style="flex-shrink: 0; opacity: 0.7;"
              aria-hidden="true"
            >
              <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
              <path d="M14 2v4a2 2 0 0 0 2 2h4" />
            </svg>
            <span style="font-family: var(--my-font-mono); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
              {{ item.label }}
            </span>
          </span>
          <span
            v-if="item.hint"
            style="font-size: 0.6875rem; color: var(--my-fg-subtle); flex-shrink: 0;"
          >
            {{ item.hint }}
          </span>
        </button>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'

export interface MyPathSuggestion {
  label: string
  path: string
  isDir: boolean
  hint?: string
}

const props = withDefaults(
  defineProps<{
    modelValue: string
    id?: string
    name?: string
    ariaInvalid?: 'true' | 'false' | boolean
    ariaLabel?: string
    ariaLabelledby?: string
    ariaDescribedby?: string
    placeholder?: string
    size?: 'sm' | 'md'
    required?: boolean
    disabled?: boolean
    inputClass?: string
    invalid?: boolean
    debounceMs?: number
    fetchSuggestions?: (query: string) => Promise<MyPathSuggestion[]> | MyPathSuggestion[]
  }>(),
  {
    placeholder: '/path/to/dir',
    size: 'md',
    required: false,
    disabled: false,
    inputClass: '',
    invalid: false,
    debounceMs: 150,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  select: [item: MyPathSuggestion]
}>()

const rootRef = ref<HTMLElement | null>(null)
const inputEl = ref<HTMLInputElement | null>(null)
const open = ref(false)
const activeIndex = ref(-1)
const suggestions = ref<MyPathSuggestion[]>([])
const rect = ref({ top: 0, left: 0, width: 240 })

let debounceTimer: ReturnType<typeof setTimeout> | null = null
let requestSeq = 0

const dropdownStyle = computed(() => ({
  position: 'fixed' as const,
  top: `${rect.value.top}px`,
  left: `${rect.value.left}px`,
  width: `${rect.value.width}px`,
  maxHeight: '14rem',
  overflowY: 'auto' as const,
  zIndex: 160,
}))

function updateAnchor() {
  const el = inputEl.value ?? rootRef.value
  if (!el) return
  const r = el.getBoundingClientRect()
  rect.value = {
    top: r.bottom + 6,
    left: r.left,
    width: Math.max(180, r.width),
  }
}

async function runFetch(raw: string) {
  if (!props.fetchSuggestions) {
    suggestions.value = []
    return
  }
  const seq = ++requestSeq
  try {
    const items = (await props.fetchSuggestions(raw)) ?? []
    if (seq !== requestSeq) return
    suggestions.value = items
    activeIndex.value = items.length > 0 ? 0 : -1
    await nextTick(updateAnchor)
  } catch {
    if (seq !== requestSeq) return
    suggestions.value = []
    activeIndex.value = -1
  }
}

function cancelFetch() {
  requestSeq++
  if (debounceTimer) clearTimeout(debounceTimer)
  suggestions.value = []
  activeIndex.value = -1
}

function scheduleFetch(val: string) {
  cancelFetch()
  debounceTimer = setTimeout(() => {
    void runFetch(val)
  }, props.debounceMs)
}

const value = computed({
  get: () => props.modelValue,
  set: onInput,
})

function onInput(val: string) {
  emit('update:modelValue', val)
  open.value = true
  updateAnchor()
  scheduleFetch(val)
}

function onFocus() {
  if (props.disabled) return
  cancelFetch()
  open.value = true
  updateAnchor()
  void runFetch(props.modelValue)
}

function onBlur() {
  // Suggestion mousedown prevents blur. Don't leave a timer that can close a refocused field.
  open.value = false
  cancelFetch()
}

function selectSuggestion(item: MyPathSuggestion) {
  cancelFetch()
  const next = item.isDir && item.path !== '/' && !item.path.endsWith('/') ? `${item.path}/` : item.path
  emit('update:modelValue', next)
  emit('select', item)
  if (item.isDir) {
    open.value = true
    updateAnchor()
    void runFetch(next)
  } else {
    open.value = false
  }
}

function onKeydown(e: KeyboardEvent) {
  if (e.isComposing || !open.value || suggestions.value.length === 0) return
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    activeIndex.value = (activeIndex.value + 1) % suggestions.value.length
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    activeIndex.value = (activeIndex.value - 1 + suggestions.value.length) % suggestions.value.length
  } else if (e.key === 'Tab' || e.key === 'Enter') {
    const chosen = suggestions.value[activeIndex.value]
    if (chosen) {
      e.preventDefault()
      selectSuggestion(chosen)
    }
  } else if (e.key === 'Escape') {
    e.preventDefault()
    e.stopPropagation()
    cancelFetch()
    open.value = false
  }
}

onBeforeUnmount(cancelFetch)
</script>
