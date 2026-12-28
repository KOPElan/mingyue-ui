<template>
  <div class="my-skeleton-group" aria-hidden="true" :data-kind="kind" :data-static="!animated || undefined">
    <span v-if="kind === 'avatar' || kind === 'card'" class="my-skeleton my-skeleton-avatar" />
    <span v-if="kind === 'image'" class="my-skeleton my-skeleton-image" />
    <div v-if="kind !== 'avatar' && kind !== 'image'" class="my-skeleton-lines">
      <div v-for="i in count(rows)" :key="i" class="my-skeleton-row">
        <span v-for="j in kind === 'table' ? count(columns) : 1" :key="j" class="my-skeleton" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  kind?: 'text' | 'avatar' | 'image' | 'card' | 'table'
  rows?: number
  columns?: number
  animated?: boolean
}>(), { kind: 'text', rows: 3, columns: 3, animated: true })
function count(value: number) {
  return Number.isFinite(value) ? Math.max(1, Math.floor(value)) : 1
}
</script>
