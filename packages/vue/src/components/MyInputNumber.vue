<template>
  <div class="my-input-number" :data-size="size" :data-invalid="invalid || undefined" :data-disabled="disabled || undefined">
    <button v-if="controls" type="button" :aria-label="decreaseLabel"
      :disabled="locked || (modelValue != null && min != null && modelValue <= min)" @click="change(-1)">
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10" stroke="currentColor" stroke-width="1.5" /></svg>
    </button>
    <input ref="el" v-bind="$attrs" class="my-input" type="number" :min="min" :max="max" :step="step"
      :disabled="disabled" :readonly="readonly" :aria-invalid="invalid || undefined" :value="modelValue ?? ''"
      @input="read" />
    <button v-if="controls" type="button" :aria-label="increaseLabel"
      :disabled="locked || (modelValue != null && max != null && modelValue >= max)" @click="change(1)">
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M8 3v10" stroke="currentColor" stroke-width="1.5" /></svg>
    </button>
  </div>
</template>

<script setup lang="ts">
import { useLocaleText } from '../composables/locale'
import { computed, ref } from 'vue'
defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{
  modelValue: number | null
  min?: number
  max?: number
  step?: number
  size?: 'sm' | 'md' | 'lg'
  controls?: boolean
  disabled?: boolean
  readonly?: boolean
  invalid?: boolean
  increaseLabel?: string
  decreaseLabel?: string
}>(), { step: 1, size: 'md', controls: true })
const increaseLabel = useLocaleText(() => props.increaseLabel, 'increase')
const decreaseLabel = useLocaleText(() => props.decreaseLabel, 'decrease')
const emit = defineEmits<{ 'update:modelValue': [value: number | null] }>()
const el = ref<HTMLInputElement>()
const locked = computed(() => props.disabled || props.readonly)
function read() {
  const n = el.value?.valueAsNumber
  emit('update:modelValue', n !== undefined && Number.isFinite(n) ? n : null)
}
function change(delta: number) {
  const input = el.value
  if (!input || locked.value) return
  const before = input.value
  // Use the browser's step base, precision and bounds, just like the arrow keys.
  if (delta > 0) input.stepUp()
  else input.stepDown()
  if (input.value !== before) {
    input.dispatchEvent(new Event('input', { bubbles: true }))
    input.dispatchEvent(new Event('change', { bubbles: true }))
  }
}
defineExpose({ el, focus: () => el.value?.focus(), blur: () => el.value?.blur() })
</script>
