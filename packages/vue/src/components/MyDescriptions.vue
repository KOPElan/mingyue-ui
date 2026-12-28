<template>
  <dl class="my-kv-list my-descriptions" :aria-label="label">
    <div v-for="item in items" :key="item.key" class="my-kv-row">
      <dt class="my-kv-key"><slot name="label" :item="item">{{ item.label }}</slot></dt>
      <dd class="my-kv-val"><slot name="value" :item="item">{{ item.value ?? emptyText }}</slot></dd>
    </div>
  </dl>
</template>

<script setup lang="ts">
export interface MyDescriptionItem {
  key: string
  label: string
  value?: string | number | null
}
withDefaults(defineProps<{ label?: string; items: MyDescriptionItem[]; emptyText?: string }>(), { emptyText: '—' })
</script>
