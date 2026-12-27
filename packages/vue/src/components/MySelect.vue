<template>
  <select
    class="my-select"
    v-model="value"
    :disabled="disabled"
    :data-invalid="invalid ? 'true' : undefined"
    :aria-invalid="invalid ? 'true' : undefined"
  >
    <option
      v-for="opt in options"
      :key="String(opt.value)"
      :value="opt.value"
      :disabled="opt.disabled"
    >
      {{ opt.label }}
    </option>
    <slot />
  </select>
</template>

<script setup lang="ts">
import { computed } from 'vue'

export interface MySelectOption {
  value: string | number
  label: string
  disabled?: boolean
}

const props = withDefaults(
  defineProps<{
    modelValue: string | number
    options?: MySelectOption[]
    invalid?: boolean
    disabled?: boolean
  }>(),
  {
    options: () => [],
    invalid: false,
    disabled: false,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
}>()

// Native v-model preserves bound option values, including number-valued slotted options.
const value = computed({
  get: () => props.modelValue,
  set: (next) => emit('update:modelValue', next),
})
</script>
