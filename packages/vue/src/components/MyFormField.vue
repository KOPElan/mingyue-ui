<template>
  <div class="my-field">
    <div
      v-if="label || $slots.label || $slots.extra"
      class="my-row my-between"
    >
      <label :for="forId || undefined" class="my-field-label">
        <slot name="label">{{ label }}</slot>
        <span v-if="required" class="my-field-required" aria-hidden="true">*</span>
      </label>
      <slot name="extra" />
    </div>

    <slot :control="control" :error="message" />

    <p v-if="message" :id="helpId" class="my-field-error my-flush" role="alert">{{ message }}</p>
    <p v-else-if="hint" :id="helpId" class="my-field-hint my-flush">{{ hint }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import { formErrors } from '../composables/formContext'

const props = defineProps<{
  label?: string
  name?: string
  forId?: string
  required?: boolean
  hint?: string
  error?: string
}>()
const errors = inject(formErrors, null)
const message = computed(() => {
  const key = props.name || props.forId
  if (props.error) return props.error
  return key && errors && Object.hasOwn(errors.value, key) ? errors.value[key] : ''
})
const helpId = computed(() =>
  props.forId && (message.value || props.hint) ? props.forId + '-message' : undefined,
)
const control = computed(() => ({
  id: props.forId || undefined,
  name: props.name || undefined,
  required: props.required,
  invalid: Boolean(message.value),
  'aria-describedby': helpId.value,
  'aria-invalid': message.value ? 'true' as const : undefined,
}))
</script>
