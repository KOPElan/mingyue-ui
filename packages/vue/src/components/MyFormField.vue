<template>
  <div class="my-field">
    <div
      v-if="label || $slots.label || $slots.extra"
      style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;"
    >
      <label :for="forId || undefined" class="my-field-label">
        <slot name="label">{{ label }}</slot>
        <span v-if="required" class="my-field-required" aria-hidden="true">*</span>
      </label>
      <slot name="extra" />
    </div>

    <slot />

    <p v-if="error" class="my-field-error" style="margin: 0;" role="alert">{{ error }}</p>
    <p v-else-if="hint" class="my-field-hint" style="margin: 0;">{{ hint }}</p>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    label?: string
    forId?: string
    required?: boolean
    hint?: string
    error?: string
  }>(),
  {
    label: '',
    forId: '',
    required: false,
    hint: '',
    error: '',
  },
)
</script>
