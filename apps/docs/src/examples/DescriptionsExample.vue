<template>
  <MyContainer flush max-width="34rem">
    <MyDescriptions label="存储节点详情" :items="items">
      <template #value="{ item }">
        <MyBadge v-if="item.key === 'status'" tone="success">{{ item.value }}</MyBadge>
        <template v-else>{{ item.value ?? '—' }}</template>
      </template>
    </MyDescriptions>
  </MyContainer>
</template>
<script setup lang="ts">
import { MyBadge, MyContainer, MyDescriptions, type MyDescriptionItem } from '@mingyue-ui/vue'

const items: MyDescriptionItem[] = [
  { key: 'node', label: '存储节点', value: 'Moon NAS' },
  { key: 'status', label: '运行状态', value: '在线' },
  { key: 'path', label: '备份路径', value: '/storage/photos/archive' },
  { key: 'errors', label: '失败次数', value: 0 },
  { key: 'lastError', label: '最近错误', value: null },
]
</script>
