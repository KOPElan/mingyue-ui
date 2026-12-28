<template>
  <label class="my-switch" :style="{ opacity: disabled ? 0.5 : 1 }">
    <input
      type="checkbox"
      :id="id"
      :name="name"
      :value="value"
      :required="required"
      :aria-invalid="invalid || ariaInvalid || undefined"
      :aria-describedby="ariaDescribedby"
      :aria-label="ariaLabel"
      :aria-labelledby="ariaLabelledby"
      :checked="modelValue"
      :disabled="disabled"
      @change="onChange"
    />
    <span class="my-switch-track" />
    <span v-if="label || $slots.default" style="font-size: 0.8125rem;"><slot>{{ label }}</slot></span>
  </label>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    modelValue: boolean
    id?: string
    name?: string
    value?: string | number
    required?: boolean
    invalid?: boolean
    ariaInvalid?: 'true' | 'false' | boolean
    ariaDescribedby?: string
    label?: string
    ariaLabel?: string
    ariaLabelledby?: string
    disabled?: boolean
  }>(),
  {
    label: '',
    value: 'on',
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
