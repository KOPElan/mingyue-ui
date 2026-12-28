<template>
  <MyContainer flush max-width="34rem">
    <MyTabs v-model="current" :items="tabs" label="传输记录">
      <template #default="{ item }">
        <MyList :label="item.label">
          <MyListItem v-for="file in files.filter(f => f.state === item.id)" :key="file.name"
            :title="file.name" :description="file.detail">
            <template #icon><MyIcon :icon="FileArchive" :size="22" /></template>
          </MyListItem>
        </MyList>
      </template>
    </MyTabs>
  </MyContainer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { FileArchive } from 'lucide-vue-next'
import { MyContainer, MyIcon, MyList, MyListItem, MyTabs } from '@mingyue-ui/vue'
const current = ref('running')
const tabs = [
  { id: 'running', label: '进行中' }, { id: 'done', label: '已完成' },
  { id: 'archived', label: '已归档', disabled: true },
]
const files = [
  { name: '海边日落.zip', detail: '正在上传 · 68%', state: 'running' },
  { name: '春日露营.zip', detail: '等待上传 · 320 MB', state: 'running' },
  { name: '山间徒步.zip', detail: '今天 09:42 · 480 MB', state: 'done' },
]
</script>
