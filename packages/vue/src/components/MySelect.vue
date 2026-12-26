<template>
  <select
    class="my-select"
    :value="modelValue"
    :disabled="disabled"
    :data-invalid="invalid ? 'true' : undefined"
    :aria-invalid="invalid ? 'true' : undefined"
    @change="onChange"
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
export interface MySelectOption {
  value: string | number
  label: string
  disabled?: boolean
}

withDefaults(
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
  'update:modelValue': [value: string]
}>()

function onChange(event: Event) {
  emit('update:modelValue', (event.target as HTMLSelectElement).value)
}
</script>
