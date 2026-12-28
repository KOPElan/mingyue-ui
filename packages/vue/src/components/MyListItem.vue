<template>
  <li class="my-list-row" :data-selected="selected || undefined">
    <component :is="clickable ? 'button' : 'div'" class="my-list-main"
      :type="clickable ? 'button' : undefined" :disabled="clickable && disabled || undefined"
      @click="clickable && !disabled && emit('select', $event)">
      <span v-if="$slots.icon" class="my-list-icon"><slot name="icon" /></span>
      <span class="my-list-copy">
        <strong>{{ title }}</strong>
        <span v-if="description || $slots.default"><slot>{{ description }}</slot></span>
      </span>
    </component>
    <div v-if="$slots.actions" class="my-list-actions"><slot name="actions" /></div>
  </li>
</template>

<script setup lang="ts">
defineProps<{ title: string; description?: string; clickable?: boolean; disabled?: boolean; selected?: boolean }>()
const emit = defineEmits<{ select: [event: MouseEvent] }>()
</script>
