<template>
  <label
    v-if="variant === 'glass'"
    v-my-glass
    class="my-search my-glass my-pill"
    :data-size="size"
    style="width: 100%; min-width: 0;"
  >
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink: 0; pointer-events: none;" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
    <input
      ref="inputEl"
      v-model="value"
      type="text"
      :class="inputClass"
      :placeholder="placeholder"
      :autofocus="autofocus"
      @input="onInput"
      @focus="emit('focus', $event)"
      @blur="emit('blur', $event)"
      @keydown="emit('keydown', $event)"
    />
    <slot name="suffix" />
    <button
      v-if="clearable && modelValue"
      type="button"
      class="my-btn"
      data-variant="ghost"
      data-size="icon-xs"
      :title="clearLabel"
      :aria-label="clearLabel"
      @click="handleClear"
    >
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
        <path d="M18 6 6 18M6 6l12 12" />
      </svg>
    </button>
    <kbd v-else-if="shortcut" class="my-kbd">{{ shortcut }}</kbd>
  </label>

  <label
    v-else
    class="my-search"
    :data-size="size"
    style="width: 100%; min-width: 0;"
  >
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink: 0; pointer-events: none;" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
    <input
      ref="inputEl"
      v-model="value"
      type="text"
      :class="inputClass"
      :placeholder="placeholder"
      :autofocus="autofocus"
      @input="onInput"
      @focus="emit('focus', $event)"
      @blur="emit('blur', $event)"
      @keydown="emit('keydown', $event)"
    />
    <button
      v-if="clearable && modelValue"
      type="button"
      class="my-btn"
      data-variant="ghost"
      data-size="icon-xs"
      :title="clearLabel"
      :aria-label="clearLabel"
      @click="handleClear"
    >
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
        <path d="M18 6 6 18M6 6l12 12" />
      </svg>
    </button>
    <kbd v-else-if="shortcut" class="my-kbd">{{ shortcut }}</kbd>
    <slot name="suffix" />
  </label>
</template>

<script setup lang="ts">
import { useLocaleText } from '../composables/locale'
import { computed, ref } from 'vue'
import { vMyGlass } from '../directives/vMyGlass'

const props = withDefaults(
  defineProps<{
    modelValue: string
    placeholder?: string
    variant?: 'surface' | 'glass'
    size?: 'sm' | 'md' | 'lg'
    shortcut?: string
    clearable?: boolean
    clearLabel?: string
    inputClass?: string
    autofocus?: boolean
  }>(),
  {
    placeholder: '',
    variant: 'surface',
    size: 'md',
    shortcut: '',
    clearable: true,
    inputClass: '',
    autofocus: false,
  },
)
const clearLabel = useLocaleText(() => props.clearLabel, 'clear', 'Clear')

const emit = defineEmits<{
  'update:modelValue': [value: string]
  clear: []
  input: [event: Event]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  keydown: [event: KeyboardEvent]
}>()

const inputEl = ref<HTMLInputElement | null>(null)

const value = computed({
  get: () => props.modelValue,
  set: (next) => emit('update:modelValue', next),
})

function onInput(event: Event) {
  if (!(event as InputEvent).isComposing) emit('input', event)
}

function handleClear() {
  emit('update:modelValue', '')
  emit('clear')
  inputEl.value?.focus()
}

defineExpose({
  focus: () => inputEl.value?.focus(),
  blur: () => inputEl.value?.blur(),
  inputEl,
})
</script>
