<template>
  <button
    ref="el"
    type="button"
    class="my-chip"
    :data-active="active ? 'true' : 'false'"
    :aria-pressed="active"
    :disabled="disabled"
    @click="$emit('click', $event)"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const el = ref<HTMLButtonElement | null>(null)
defineExpose({ el })

withDefaults(
  defineProps<{
    active?: boolean
    disabled?: boolean
  }>(),
  {
    active: false,
    disabled: false,
  },
)

defineEmits<{
  click: [event: MouseEvent]
}>()
</script>
