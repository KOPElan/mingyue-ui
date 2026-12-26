<template>
  <div class="my-segmented" role="tablist">
    <button
      v-for="opt in options"
      :key="opt.value"
      type="button"
      class="my-tab"
      role="tab"
      :data-active="opt.value === modelValue ? 'true' : 'false'"
      :aria-selected="opt.value === modelValue ? 'true' : 'false'"
      @click="$emit('update:modelValue', opt.value)"
    >
      <span>{{ opt.label }}</span>
      <span v-if="opt.badge !== undefined" class="my-badge" style="padding: 0.1rem 0.4rem;">
        {{ opt.badge }}
      </span>
    </button>
  </div>
</template>

<script setup lang="ts">
export interface MySegmentedOption {
  value: string
  label: string
  badge?: string | number
}

defineProps<{
  modelValue: string
  options: MySegmentedOption[]
}>()

defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>
