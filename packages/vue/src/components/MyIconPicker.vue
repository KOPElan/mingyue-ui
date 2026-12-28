<template>
  <div ref="rootRef" style="position: relative; width: 100%; display: flex; align-items: center; gap: 0.625rem;">
    <div style="flex-shrink: 0;">
      <slot name="preview" :value="modelValue" :item="selectedItem">
        <MySquircleIcon
          :size="compact ? 'sm' : 'md'"
          :src="selectedItem?.src"
          :alt="selectedItem?.label || modelValue"
        >
          <span style="font-size: 0.78rem; font-weight: 700;">
            {{ (selectedItem?.label || modelValue || '?').slice(0, 1).toUpperCase() }}
          </span>
        </MySquircleIcon>
      </slot>
    </div>

    <div style="flex: 1; min-width: 0;">
      <MySearchInput
        v-model="query"
        :size="compact ? 'sm' : 'md'"
        :placeholder="placeholder"
        @focus="openDropdown"
        @input="onQueryInput"
        @clear="onClear"
        @keydown="onKeydown"
      />
    </div>

    <Teleport to="body">
      <div
        v-if="open"
        ref="panelRef"
        class="my-popover"
        role="listbox"
        :style="dropdownStyle"
      >
        <div v-if="loading" style="padding: 1.25rem; text-align: center; font-size: 0.78rem; color: var(--my-fg-muted);">
          <span class="my-spinner" data-size="sm" />
        </div>

        <div v-else-if="groupedOptions.length === 0" class="my-empty" style="padding: 1.25rem 0.75rem;">
          {{ emptyText }}
        </div>

        <div v-else style="display: flex; flex-direction: column; gap: 0.75rem;">
          <div v-for="group in groupedOptions" :key="group.label" style="display: flex; flex-direction: column; gap: 0.375rem;">
            <div style="display: flex; align-items: center; justify-content: space-between; font-size: 0.6875rem; font-weight: 600; color: var(--my-fg-subtle); padding: 0 0.125rem;">
              <span>{{ group.label }}</span>
              <span>{{ group.items.length }}</span>
            </div>
            <div class="my-icon-grid">
              <button
                v-for="item in group.items"
                :key="item.value"
                type="button"
                class="my-icon-option"
                role="option"
                :aria-selected="modelValue === item.value ? 'true' : 'false'"
                :data-selected="modelValue === item.value ? 'true' : undefined"
                :title="item.label"
                @mousedown.prevent="selectItem(item)"
              >
                <slot name="option-icon" :item="item">
                  <img
                    v-if="item.src"
                    :src="item.src"
                    :alt="item.label"
                    style="width: 20px; height: 20px; object-fit: contain;"
                  />
                  <span v-else style="font-size: 0.8125rem; font-weight: 700;">
                    {{ item.label.slice(0, 1).toUpperCase() }}
                  </span>
                </slot>
                <span style="font-size: 0.625rem; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                  {{ item.label }}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { useLocaleText, useMingYueLocale } from '../composables/locale'
import { computed, nextTick, onBeforeUnmount, reactive, ref, watch } from 'vue'
import MySearchInput from './MySearchInput.vue'
import MySquircleIcon from './MySquircleIcon.vue'

const { messages } = useMingYueLocale()

export interface MyIconPickerItem {
  value: string
  label: string
  group?: string
  src?: string
  keywords?: string[]
}

const props = withDefaults(
  defineProps<{
    modelValue: string
    options?: MyIconPickerItem[]
    fetchOptions?: (query: string) => Promise<MyIconPickerItem[]> | MyIconPickerItem[]
    placeholder?: string
    emptyText?: string
    compact?: boolean
    debounceMs?: number
  }>(),
  {
    options: () => [],
    fetchOptions: undefined,
    compact: false,
    debounceMs: 150,
  },
)
const placeholder = useLocaleText(() => props.placeholder, 'iconSearch')
const emptyText = useLocaleText(() => props.emptyText, 'noIcons')

const emit = defineEmits<{
  'update:modelValue': [value: string]
  select: [item: MyIconPickerItem]
}>()

const rootRef = ref<HTMLElement | null>(null)
const panelRef = ref<HTMLElement | null>(null)
const open = ref(false)
const query = ref(props.modelValue)
const remoteItems = ref<MyIconPickerItem[]>([])
const loading = ref(false)
const rect = reactive({ top: 0, left: 0, width: 280 })

let debounceTimer: ReturnType<typeof setTimeout> | null = null
let requestSeq = 0

watch(
  () => props.modelValue,
  (val) => {
    if (!open.value) query.value = val
  },
)

const allKnown = computed(() => [...props.options, ...remoteItems.value])
const selectedItem = computed(() => allKnown.value.find((i) => i.value === props.modelValue) ?? null)

const filteredLocal = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return props.options
  return props.options.filter((i) => {
    const hay = [i.value, i.label, i.group ?? '', ...(i.keywords ?? [])].join(' ').toLowerCase()
    return hay.includes(q)
  })
})

const groupedOptions = computed(() => {
  const map = new Map<string, MyIconPickerItem[]>()
  const merged = [...filteredLocal.value]
  for (const r of remoteItems.value) {
    if (!merged.some((m) => m.value === r.value)) merged.push(r)
  }
  for (const item of merged) {
    const key = item.group || messages.icons
    const list = map.get(key)
    if (list) list.push(item)
    else map.set(key, [item])
  }
  return Array.from(map.entries()).map(([label, items]) => ({ label, items }))
})

const dropdownStyle = computed(() => ({
  position: 'fixed' as const,
  top: `${rect.top}px`,
  left: `${rect.left}px`,
  width: `${rect.width}px`,
  maxHeight: '18rem',
  overflowY: 'auto' as const,
  padding: '0.75rem',
  zIndex: 165,
}))

function updateAnchor() {
  const el = rootRef.value
  if (!el) return
  const r = el.getBoundingClientRect()
  rect.top = Math.round(r.bottom + 8)
  rect.left = Math.max(12, Math.round(r.left))
  rect.width = Math.min(window.innerWidth - 24, Math.max(240, Math.round(r.width)))
}

async function runFetch(text: string) {
  if (!props.fetchOptions) return
  const seq = ++requestSeq
  loading.value = true
  try {
    const res = (await props.fetchOptions(text)) ?? []
    if (seq !== requestSeq) return
    remoteItems.value = res
  } catch {
    if (seq !== requestSeq) return
    remoteItems.value = []
  } finally {
    if (seq === requestSeq) loading.value = false
  }
}

function scheduleFetch(text: string) {
  if (!props.fetchOptions) return
  if (debounceTimer) clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    void runFetch(text)
  }, props.debounceMs)
}

function openDropdown() {
  open.value = true
  updateAnchor()
  void nextTick(updateAnchor)
  if (props.fetchOptions && remoteItems.value.length === 0) {
    void runFetch(query.value)
  }
}

function onQueryInput() {
  open.value = true
  updateAnchor()
  scheduleFetch(query.value)
}

function onClear() {
  query.value = ''
  if (props.fetchOptions) void runFetch('')
}

function selectItem(item: MyIconPickerItem) {
  emit('update:modelValue', item.value)
  emit('select', item)
  query.value = item.value
  open.value = false
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) {
    e.preventDefault()
    open.value = false
  }
}

function onPointerDown(e: MouseEvent) {
  if (!open.value) return
  const t = e.target as Node
  if (rootRef.value?.contains(t) || panelRef.value?.contains(t)) return
  open.value = false
}

watch(open, (active) => {
  if (typeof document === 'undefined') return
  if (active) {
    document.addEventListener('mousedown', onPointerDown)
    window.addEventListener('resize', updateAnchor)
    window.addEventListener('scroll', updateAnchor, true)
  } else {
    document.removeEventListener('mousedown', onPointerDown)
    window.removeEventListener('resize', updateAnchor)
    window.removeEventListener('scroll', updateAnchor, true)
  }
})

onBeforeUnmount(() => {
  if (debounceTimer) clearTimeout(debounceTimer)
  if (typeof document !== 'undefined') {
    document.removeEventListener('mousedown', onPointerDown)
    window.removeEventListener('resize', updateAnchor)
    window.removeEventListener('scroll', updateAnchor, true)
  }
})
</script>
