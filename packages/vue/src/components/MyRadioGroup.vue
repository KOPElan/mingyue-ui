<template>
  <div class="my-radio-group" role="radiogroup" :data-variant="variant" :aria-required="required || undefined" :aria-invalid="invalid || undefined" :data-direction="direction">
    <label
      v-for="opt in options"
      :key="String(opt.value)"
      class="my-radio-item"
      :data-disabled="disabled || opt.disabled ? 'true' : undefined"
    >
      <input
        type="radio"
        class="my-radio"
        :id="opt === firstEnabled ? id : undefined"
        :required="required"
        :name="groupName"
        :value="opt.value"
        :checked="opt.value === modelValue"
        :disabled="disabled || opt.disabled"
        @change="onChange(opt.value)"
      />
      <span style="display: flex; flex-direction: column; gap: 0.125rem; min-width: 0;">
        <span class="my-radio-title"><slot name="icon" :option="opt" />{{ opt.label }}</span>
        <span
          v-if="opt.description"
          style="font-size: 0.72rem; color: var(--my-fg-muted); line-height: 1.4;"
        >
          {{ opt.description }}
        </span>
      </span>
    </label>
  </div>
</template>

<script lang="ts">
let seq = 0
</script>

<script setup lang="ts">
import { computed } from 'vue'

export interface MyRadioOption {
  value: string | number
  label: string
  description?: string
  disabled?: boolean
}

const fallbackName = `my-radio-${++seq}`

const props = withDefaults(
  defineProps<{
    modelValue: string | number
    options: MyRadioOption[]
    direction?: 'row' | 'column'
    variant?: 'default' | 'card'
    id?: string
    required?: boolean
    invalid?: boolean
    name?: string
    disabled?: boolean
  }>(),
  {
    direction: 'row',
    name: '',
    disabled: false,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
}>()

const firstEnabled = computed(() => props.options.find(option => !option.disabled))
const groupName = computed(() => props.name || fallbackName)

function onChange(value: string | number) {
  if (props.disabled) return
  emit('update:modelValue', value)
}
</script>
