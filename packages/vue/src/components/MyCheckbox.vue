<template>
  <label
    :style="{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      cursor: disabled ? 'not-allowed' : 'pointer',
      fontSize: '0.8125rem',
      opacity: disabled ? 0.5 : 1,
    }"
  >
    <input
      type="checkbox"
      class="my-checkbox"
      :aria-label="ariaLabel"
      :aria-labelledby="ariaLabelledby"
      :checked="modelValue"
      :disabled="disabled"
      @change="onChange"
    />
    <span v-if="label || $slots.default"><slot>{{ label }}</slot></span>
  </label>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    modelValue: boolean
    label?: string
    ariaLabel?: string
    ariaLabelledby?: string
    disabled?: boolean
  }>(),
  {
    label: '',
    disabled: false,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

function onChange(event: Event) {
  emit('update:modelValue', (event.target as HTMLInputElement).checked)
}
</script>
