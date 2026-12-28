<template>
  <form ref="el" class="my-form" :data-layout="layout" :novalidate="!nativeValidation" :aria-busy="busy || undefined"
    @submit.prevent="submit" @reset.prevent="reset" @input="revalidate" @change="revalidate">
    <slot :errors="errors" :busy="busy" />
    <div v-if="$slots.actions" class="my-form-actions" :data-sticky="stickyActions || undefined">
      <slot name="actions" :errors="errors" :busy="busy" />
    </div>
  </form>
</template>

<script setup lang="ts">
import { provide, ref, shallowRef } from 'vue'
import { formErrors, type MyFormErrors } from '../composables/formContext'
const props = defineProps<{
  layout?: 'vertical' | 'horizontal'
  stickyActions?: boolean
  nativeValidation?: boolean
  validator?: (values: FormData) => MyFormErrors
  busy?: boolean
}>()
const emit = defineEmits<{
  submit: [values: FormData, event: SubmitEvent]
  invalid: [errors: MyFormErrors]
  reset: [event: Event]
}>()

const el = ref<HTMLFormElement>()
const errors = shallowRef<MyFormErrors>({})
provide(formErrors, errors)

function validate(values = new FormData(el.value), focus = true) {
  const form = el.value
  if (!form) return false
  const next: MyFormErrors = Object.create(null)
  const custom = props.validator?.(values)
  let first: HTMLElement | undefined
  for (const control of Array.from(form.elements)) {
    if (!(control instanceof HTMLInputElement || control instanceof HTMLSelectElement ||
      control instanceof HTMLTextAreaElement) || !control.willValidate) continue
    const name = control.name
    const message = (name && custom && Object.hasOwn(custom, name) && custom[name]) || control.validationMessage
    if (!message) continue
    next[name || control.id || '_form'] = message
    first ??= control
  }
  errors.value = next
  if (focus) first?.focus()
  return !first
}

function revalidate(event: Event) {
  if (event instanceof InputEvent && event.isComposing) return
  if (Object.keys(errors.value).length) validate(undefined, false)
}

function submit(event: SubmitEvent) {
  if (props.busy) return
  const data = new FormData(el.value, event.submitter ?? undefined)
  if (validate(data)) emit('submit', data, event)
  else emit('invalid', errors.value)
}

function clearErrors() { errors.value = {} }
function reset(event: Event) {
  if (props.busy) return
  clearErrors()
  emit('reset', event)
}
defineExpose({ el, validate: () => validate(), clearErrors, errors })
</script>
