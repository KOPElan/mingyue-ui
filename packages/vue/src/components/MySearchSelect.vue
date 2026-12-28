<template>
  <div ref="anchor" class="my-picker my-search-select" :data-invalid="invalid || undefined" :data-disabled="disabled || undefined">
    <input ref="input" v-bind="$attrs" class="my-input" role="combobox" autocomplete="off"
      aria-autocomplete="list" :aria-expanded="open" :aria-controls="open ? listId : undefined"
      :aria-activedescendant="open && active >= 0 ? listId + '-' + active : undefined"
      :aria-required="required || undefined" :aria-invalid="invalid || undefined"
      :value="open ? query : selected?.label" :placeholder="selected?.label || placeholder"
      :disabled="disabled" @click="show" @keydown="keydown" @input.stop="search" @blur="open = false"
      @focus="input?.select()" @compositionend="search" />
    <!-- Keep search terms out of FormData, including while a query is in progress. -->
    <select class="my-picker-value" tabindex="-1" aria-hidden="true" ref="proxy" :name="name"
      :disabled="disabled" :required="required" @focus="input?.focus()">
      <option :value="selected?.value ?? ''">{{ selected?.label }}</option>
    </select>
    <button v-if="clearable && modelValue != null" type="button" class="my-btn" data-variant="ghost"
      data-size="icon-sm" :disabled="disabled" :aria-label="clearLabel" @mousedown.prevent @click="choose(null)">×</button>
    <button type="button" class="my-btn" data-variant="ghost" data-size="icon-sm" tabindex="-1"
      :disabled="disabled" :aria-label="placeholder" :aria-expanded="open" @mousedown.prevent @click="open ? open = false : show()">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="m4 6 4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
      </svg>
    </button>
    <MyPopover v-model:open="open" :anchor="anchor" :offset="5">
      <div ref="list" :id="listId" role="listbox" :aria-label="placeholder" class="my-menu my-menu-panel my-search-options"
        :style="{ width: width + 'px' }" @mousedown.prevent>
        <button v-for="(option, index) in results" :key="option.value" type="button" role="option"
          :id="listId + '-' + index" tabindex="-1" class="my-menu-item" :disabled="option.disabled"
          :aria-selected="option.value === modelValue" :data-active="index === active || undefined"
          @mouseenter="!option.disabled && (active = index)" @click="choose(option)">
          <span><slot name="option" :option="option">{{ option.label }}</slot></span>
          <span v-if="option.value === modelValue" aria-hidden="true">✓</span>
        </button>
        <div v-if="!results.length" role="status" class="my-menu-label"><slot name="empty">{{ emptyText }}</slot></div>
      </div>
    </MyPopover>
  </div>
</template>

<script lang="ts">
let sequence = 0
</script>
<script setup lang="ts">
import { useLocaleText } from '../composables/locale'
import { computed, nextTick, ref, watch } from 'vue'
import MyPopover from './MyPopover.vue'
import type { MySelectOption } from './MySelect.vue'

export interface MySearchOption extends MySelectOption {
  keywords?: string[]
}
defineOptions({ inheritAttrs: false })
const props = defineProps<{
  options: MySearchOption[]
  placeholder?: string
  emptyText?: string
  clearLabel?: string
  clearable?: boolean
  disabled?: boolean
  required?: boolean
  invalid?: boolean
  name?: string
}>()
const placeholder = useLocaleText(() => props.placeholder, 'searchSelect')
const emptyText = useLocaleText(() => props.emptyText, 'noMatches')
const clearLabel = useLocaleText(() => props.clearLabel, 'clearSelection')
const modelValue = defineModel<string | number | null>({ required: true })
const emit = defineEmits<{ select: [option: MySearchOption | null] }>()
const listId = 'my-search-options-' + ++sequence
const input = ref<HTMLInputElement>()
const proxy = ref<HTMLSelectElement>()
const anchor = ref<HTMLElement>()
const list = ref<HTMLElement>()
const width = ref(0)
const open = ref(false)
const query = ref('')
const active = ref(-1)
const selected = computed(() => props.options.find(item => item.value === modelValue.value))
const results = computed(() => {
  const term = query.value.trim().toLowerCase()
  if (!term) return props.options
  return props.options.filter(item => [item.label, ...(item.keywords ?? [])].some(s => s.toLowerCase().includes(term)))
})
function initialIndex() {
  const index = results.value.findIndex(item => !item.disabled && item.value === modelValue.value)
  return index >= 0 ? index : results.value.findIndex(item => !item.disabled)
}
watch([results, open], () => { active.value = initialIndex() })
watch(() => props.disabled, disabled => { if (disabled) open.value = false })
watch([active, open, results], () => {
  if (open.value) list.value?.querySelectorAll('button')[active.value]?.scrollIntoView?.({ block: 'nearest' })
}, { flush: 'post' })
watch(open, (shown, _, cleanup) => {
  if (!shown || !anchor.value || typeof ResizeObserver === 'undefined') return
  const observer = new ResizeObserver(() => { width.value = anchor.value?.offsetWidth ?? 0 })
  observer.observe(anchor.value)
  cleanup(() => observer.disconnect())
})
function show() {
  if (open.value || props.disabled) return
  width.value = anchor.value?.offsetWidth ?? 0
  query.value = ''
  input.value?.focus()
  open.value = true
}
function search(event: Event) {
  if ((event as InputEvent).isComposing || props.disabled) return
  const value = (event.target as HTMLInputElement).value
  show()
  query.value = value
}
function choose(option: MySearchOption | null) {
  if (option?.disabled || props.disabled) return
  modelValue.value = option?.value ?? null
  emit('select', option)
  open.value = false
  input.value?.focus()
  void nextTick(() => {
    input.value?.select()
    proxy.value?.dispatchEvent(new Event('change', { bubbles: true }))
  })
}
function keydown(event: KeyboardEvent) {
  if (event.isComposing || event.defaultPrevented || props.disabled) return
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    const step = event.key === 'ArrowDown' ? 1 : -1
    if (!open.value) show()
    else {
      const count = results.value.length
      for (let i = 1; i <= count; i++) {
        const index = (active.value + step * i + count) % count
        if (!results.value[index]?.disabled) { active.value = index; break }
      }
    }
  } else if (event.key === 'Enter' && open.value) {
    const option = results.value[active.value]
    if (option) choose(option)
  } else return
  event.preventDefault()
  event.stopPropagation()
}
defineExpose({ focus: () => input.value?.focus(), blur: () => input.value?.blur() })
</script>
