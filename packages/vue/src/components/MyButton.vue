<template>
  <button
    :type="type"
    class="my-btn"
    :data-variant="variant"
    :data-size="size"
    :disabled="disabled || loading"
    @click="$emit('click', $event)"
  >
    <span v-if="loading" class="my-spinner" data-size="sm" aria-hidden="true" />
    <slot />
  </button>
</template>

<script setup lang="ts">
export type MyButtonVariant = 'primary' | 'secondary' | 'soft' | 'ghost' | 'danger' | 'danger-solid'
export type MyButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm' | 'icon-xs'

withDefaults(
  defineProps<{
    variant?: MyButtonVariant
    size?: MyButtonSize
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
    loading?: boolean
  }>(),
  {
    variant: 'secondary',
    size: 'md',
    type: 'button',
    disabled: false,
    loading: false,
  },
)

defineEmits<{
  click: [event: MouseEvent]
}>()
</script>
