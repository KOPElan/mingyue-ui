<template>
  <input
    ref="el"
    class="my-input"
    :type="type"
    v-model="value"
    :placeholder="placeholder"
    :disabled="disabled"
    :data-size="size"
    :data-invalid="invalid ? 'true' : undefined"
    :aria-invalid="invalid ? 'true' : undefined"
    @focus="$emit('focus', $event)"
    @blur="$emit('blur', $event)"
    @keydown="$emit('keydown', $event)"
  />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

const props = withDefaults(
  defineProps<{
    modelValue: string | number
    modelModifiers?: { number?: boolean }
    type?: string
    size?: 'sm' | 'md'
    placeholder?: string
    invalid?: boolean
    disabled?: boolean
  }>(),
  {
    type: 'text',
    size: 'md',
    placeholder: '',
    invalid: false,
    disabled: false,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  keydown: [event: KeyboardEvent]
}>()

const el = ref<HTMLInputElement | null>(null)

// Let Vue defer model updates until the IME commits the composition.
const value = computed({
  get: () => props.modelValue,
  set: (next) => emit('update:modelValue', props.modelModifiers?.number ? next : String(next)),
})

defineExpose({
  focus: () => el.value?.focus(),
  blur: () => el.value?.blur(),
  el,
})
</script>
