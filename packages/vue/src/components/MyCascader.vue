<template>
  <div ref="anchor" class="my-picker my-cascader" :data-disabled="disabled || undefined" :data-invalid="invalid || undefined">
    <button ref="trigger" v-bind="$attrs" type="button" class="my-cascader-trigger"
      :disabled="disabled" :aria-invalid="invalid || undefined" :aria-expanded="open" aria-haspopup="dialog"
      @click="open ? open = false : show()" @keydown.down.prevent="show">
      <span :data-placeholder="!selected.length || undefined">{{ text || placeholder }}</span>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="m4 6 4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
      </svg>
    </button>
    <select ref="proxy" class="my-picker-value" tabindex="-1" aria-hidden="true" :required="required"
      :name="name" :disabled="disabled" @focus="trigger?.focus()">
      <option :value="selected.at(-1)?.value ?? ''">{{ text }}</option>
    </select>
    <button v-if="clearable && modelValue.length" type="button" class="my-btn" data-size="icon-sm"
      data-variant="ghost" :disabled="disabled" :aria-label="clearLabel" @click="commit([])">×</button>
    <MyPopover v-model:open="open" :anchor="anchor" :offset="5">
      <div ref="panel" class="my-menu my-menu-panel my-cascade-panel" role="dialog" :aria-label="placeholder"
        tabindex="-1" @keydown="navigate" @focusout="leave">
        <button v-if="parents.length" type="button" class="my-menu-item my-cascade-back" @click="back">
          <span>‹ {{ backLabel }}</span><span>{{ parents.map(p => p.label).join(separator) }}</span>
        </button>
        <button v-for="option in level" :key="option.value" type="button"
          class="my-menu-item my-cascade-option" :disabled="option.disabled"
          :aria-current="selected[parents.length] === option ? 'true' : undefined" @click="choose(option)">
          <span><slot :option="option" :depth="parents.length">{{ option.label }}</slot></span>
          <span v-if="option.children?.length" aria-hidden="true">›</span>
          <span v-else-if="selected.at(-1) === option" aria-hidden="true">✓</span>
        </button>
        <div v-if="!level.length" class="my-menu-label">{{ emptyText }}</div>
      </div>
    </MyPopover>
  </div>
</template>
<script setup lang="ts">
import { useLocaleText } from '../composables/locale'
import { computed, nextTick, ref, shallowRef, watch } from 'vue'
import MyPopover from './MyPopover.vue'

export interface MyCascaderOption {
  value: string | number
  label: string
  disabled?: boolean
  children?: MyCascaderOption[]
}
defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{
  options: MyCascaderOption[]
  name?: string
  required?: boolean
  invalid?: boolean
  disabled?: boolean
  clearable?: boolean
  placeholder?: string
  emptyText?: string
  clearLabel?: string
  backLabel?: string
  separator?: string
}>(), { separator: ' / ' })
const placeholder = useLocaleText(() => props.placeholder, 'select')
const emptyText = useLocaleText(() => props.emptyText, 'noOptions')
const clearLabel = useLocaleText(() => props.clearLabel, 'clearSelection')
const backLabel = useLocaleText(() => props.backLabel, 'back')
const modelValue = defineModel<(string | number)[]>({ default: () => [] })
const emit = defineEmits<{ select: [path: MyCascaderOption[]] }>()
const trigger = ref<HTMLButtonElement>()
const proxy = ref<HTMLSelectElement>()
const anchor = ref<HTMLElement>()
const panel = ref<HTMLElement>()
const open = ref(false)
const parents = shallowRef<MyCascaderOption[]>([])
const selected = computed(() => {
  const path: MyCascaderOption[] = []
  let options = props.options
  for (const value of modelValue.value) {
    const item = options.find(option => option.value === value)
    if (!item) return []
    path.push(item)
    options = item.children ?? []
  }
  return options.length ? [] : path
})
const text = computed(() => selected.value.map(option => option.label).join(props.separator))
const level = computed(() => parents.value.at(-1)?.children ?? props.options)

function focusOption(item?: MyCascaderOption) {
  void nextTick(() => {
    const buttons = panel.value?.querySelectorAll<HTMLButtonElement>('.my-cascade-option')
    const active = item && !item.disabled ? buttons?.[level.value.indexOf(item)] : undefined
    const first = panel.value?.querySelector<HTMLButtonElement>('.my-cascade-option:enabled')
    const target = active ?? first ?? panel.value?.querySelector('button:enabled') ?? panel.value
    target?.focus()
  })
}
function show() {
  if (props.disabled || open.value) return
  parents.value = selected.value.slice(0, -1)
  open.value = true
  focusOption(selected.value.at(-1))
}
function back() {
  const previous = parents.value.at(-1)
  if (!previous) return
  parents.value = parents.value.slice(0, -1)
  focusOption(previous)
}
function choose(option: MyCascaderOption) {
  if (option.disabled || props.disabled) return
  const path = [...parents.value, option]
  if (!option.children?.length) return commit(path)
  parents.value = path
  focusOption(selected.value[path.length])
}
function commit(path: MyCascaderOption[]) {
  if (props.disabled) return
  modelValue.value = path.map(option => option.value)
  emit('select', path)
  open.value = false
  trigger.value?.focus()
  void nextTick(() => proxy.value?.dispatchEvent(new Event('change', { bubbles: true })))
}
function leave(event: FocusEvent) {
  if (event.relatedTarget instanceof Node && !panel.value?.contains(event.relatedTarget) &&
      !anchor.value?.contains(event.relatedTarget)) open.value = false
}
function navigate(event: KeyboardEvent) {
  const items = Array.from(panel.value!.querySelectorAll<HTMLButtonElement>('button:enabled'))
  const current = items.indexOf(event.target as HTMLButtonElement)
  switch (event.key) {
    case 'ArrowLeft': back(); break
    case 'ArrowRight':
      if (items[current]?.classList.contains('my-cascade-option')) items[current].click()
      break
    case 'ArrowDown': items[(current + 1) % items.length]?.focus(); break
    case 'ArrowUp': items[(current + items.length - 1) % items.length]?.focus(); break
    case 'Home': items[0]?.focus(); break
    case 'End': items.at(-1)?.focus(); break
    case 'Tab': open.value = false; trigger.value?.focus(); break
    default: return
  }
  event.preventDefault()
}
watch(open, shown => {
  if (!shown && panel.value?.contains(document.activeElement)) trigger.value?.focus()
})
watch([() => props.disabled, () => props.options], () => { open.value = false })
defineExpose({ focus: () => trigger.value?.focus() })
</script>
