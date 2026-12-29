<template>
  <MyFlex align="center" justify="space-between">
    <MySwitch v-model="compact" label="窄屏使用紧凑列表" />
    <MyBadge tone="accent">已选 {{ selected.length }} / {{ rows.length }}</MyBadge>
  </MyFlex>
  <MyDataTable v-model:selected-keys="selected" :responsive="compact ? 'list' : true" action-column="action" :columns="columns"
    :rows="rows" selectable range-selection min-width="36rem" label="备份任务"
    :row-select-label="row => '选择 ' + row.task">
    <template #cell-status="{ value }">
      <MyBadge :tone="value === '已完成' ? 'success' : 'info'">{{ value }}</MyBadge>
    </template>
    <template #cell-action="{ row }">
      <MyButton size="xs" variant="soft" :aria-label="'查看 ' + row.task" @click.stop="details = row">详情</MyButton>
    </template>
  </MyDataTable>
  <MyDrawer :open="!!details" title="任务详情" @update:open="!$event && (details = null)">
    <MyDescriptions v-if="details" :items="[
      { key: 'task', label: '任务', value: details.task },
      { key: 'path', label: '存储路径', value: details.path },
      { key: 'status', label: '状态', value: details.status },
    ]" />
  </MyDrawer>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { MyBadge, MyButton, MyDataTable, MyDescriptions, MyDrawer, MyFlex, MySwitch, type MyTableColumn } from '@mingyue-ui/vue'

const compact = ref(true)
const selected = ref<(string | number)[]>([1])
const details = ref<Record<string, string | number> | null>(null)
const columns: MyTableColumn[] = [
  { key: 'task', label: '任务', minWidth: '8rem' },
  { key: 'date', label: '执行时间' },
  { key: 'size', label: '大小', align: 'right' },
  { key: 'status', label: '状态', align: 'center' },
  { key: 'action', label: '操作', align: 'right' },
]
const rows = [
  { id: 1, task: '家庭相册', date: '今天 09:30', size: '2.8 GB', status: '同步中', path: '/photos/family' },
  { id: 2, task: '工作资料', date: '今天 08:00', size: '860 MB', status: '已完成', path: '/documents/work' },
  { id: 3, task: '系统快照', date: '昨天 22:00', size: '4.2 GB', status: '已完成', path: '/backup/system/snapshots' },
]
</script>
