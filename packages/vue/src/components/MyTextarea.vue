<template>
  <textarea
    ref="el"
    class="my-textarea"
    v-model="value"
    :rows="rows"
    :placeholder="placeholder"
    :disabled="disabled"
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
    modelValue: string
    rows?: number
    placeholder?: string
    invalid?: boolean
    disabled?: boolean
  }>(),
  {
    rows: 3,
    placeholder: '',
    invalid: false,
    disabled: false,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  keydown: [event: KeyboardEvent]
}>()

const el = ref<HTMLTextAreaElement | null>(null)

// Let Vue defer model updates until the IME commits the composition.
const value = computed({
  get: () => props.modelValue,
  set: (next) => emit('update:modelValue', next),
})

defineExpose({
  focus: () => el.value?.focus(),
  blur: () => el.value?.blur(),
  el,
})
</script>
