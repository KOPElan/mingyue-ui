<template>
  <div class="my-steps" :data-direction="direction">
    <ol :aria-label="label">
      <li v-for="(step, index) in items" :key="step.key" :data-state="state(step, index)"
        :aria-current="index === modelValue ? 'step' : undefined">
        <component :is="clickable ? 'button' : 'div'" class="my-step"
          :type="clickable ? 'button' : undefined" :disabled="clickable && step.disabled || undefined"
          @click="select(step, index)">
          <span class="my-step-marker" aria-hidden="true">
            <slot name="icon" :item="step" :index="index" :status="state(step, index)">
              {{ state(step, index) === 'done' ? '✓' : state(step, index) === 'error' ? '!' : index + 1 }}
            </slot>
          </span>
          <span class="my-step-copy">
            <strong>{{ step.title }}</strong>
            <span v-if="step.description">{{ step.description }}</span>
          </span>
        </component>
      </li>
    </ol>
  </div>
</template>
<script setup lang="ts">
import { useLocaleText } from '../composables/locale'
export type MyStepStatus = 'pending' | 'active' | 'done' | 'error'
export interface MyStepItem {
  key: string | number
  title: string
  description?: string
  status?: MyStepStatus
  disabled?: boolean
}
const props = withDefaults(defineProps<{
  items: MyStepItem[]
  label?: string
  direction?: 'auto' | 'horizontal' | 'vertical'
  clickable?: boolean
}>(), { direction: 'auto' })
const label = useLocaleText(() => props.label, 'steps')
const modelValue = defineModel<number>({ default: 0 })
function state(step: MyStepItem, index: number): MyStepStatus {
  return step.status ?? (index < modelValue.value ? 'done' : index === modelValue.value ? 'active' : 'pending')
}
function select(step: MyStepItem, index: number) {
  if (props.clickable && !step.disabled) modelValue.value = index
}
</script>
