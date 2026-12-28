<template>
  <section class="my-empty my-result" :data-status="status">
    <div class="my-result-icon" aria-hidden="true"><slot name="icon">{{ marks[status] }}</slot></div>
    <strong>{{ title }}</strong>
    <p v-if="description || $slots.default"><slot>{{ description }}</slot></p>
    <div v-if="$slots.actions" class="my-row"><slot name="actions" /></div>
  </section>
</template>

<script setup lang="ts">
export type MyResultStatus = 'info' | 'success' | 'warning' | 'error' | 'forbidden' | '404'
withDefaults(defineProps<{ title: string; description?: string; status?: MyResultStatus }>(), { status: 'info' })
const marks = { info: 'i', success: '✓', warning: '!', error: '×', forbidden: '403', '404': '404' }
</script>
