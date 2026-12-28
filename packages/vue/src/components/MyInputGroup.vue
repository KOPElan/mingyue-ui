<template>
  <div class="my-input-group my-field-group" :data-invalid="invalid || undefined">
    <span v-if="$slots.prefix" class="my-field-addon"><slot name="prefix" /></span>
    <slot />
    <span v-if="$slots.suffix" class="my-field-addon"><slot name="suffix" /></span>
  </div>
</template>

<script setup lang="ts">
defineProps<{ invalid?: boolean }>()
</script>
