<template>
  <div style="display: flex; flex-direction: column; gap: 0.875rem;">
    <MyHeaderPortal position="center">
      <MySearchInput
        v-model="filterText"
        variant="glass"
        size="sm"
        placeholder="通过 MyHeaderPortal 投射到窗口标题栏中央…"
        style="max-width: 340px;"
      />
    </MyHeaderPortal>

    <MyAlert tone="info" title="HeaderPortal & useAppHeader 已联动">
      上方居中的搜索框由子组件通过 <code>&lt;MyHeaderPortal position="center"&gt;</code> 投射；右上角自动出现的刷新按钮由子组件调用 <code>useAppHeader({ refresh })</code> 注册（已刷新 {{ refreshCount }} 次）。
    </MyAlert>

    <div class="my-table-wrap">
      <table class="my-table">
        <thead>
          <tr>
            <th>名称</th>
            <th>类型</th>
            <th>大小</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="entry in filtered" :key="entry.name">
            <td><code>{{ entry.name }}</code></td>
            <td>
              <MyBadge :tone="entry.isDir ? 'warning' : 'info'">
                {{ entry.isDir ? '目录' : '文件' }}
              </MyBadge>
            </td>
            <td style="color: var(--my-fg-muted);">{{ entry.size }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { MyAlert, MyBadge, MyHeaderPortal, MySearchInput, useAppHeader, useToast } from '@mingyue-ui/vue'

const toast = useToast()
const filterText = ref('')
const refreshCount = ref(0)

const entries = [
  { name: 'packages/core/', isDir: true, size: '—' },
  { name: 'packages/vue/', isDir: true, size: '—' },
  { name: 'packages/ai/', isDir: true, size: '—' },
  { name: 'apps/docs/', isDir: true, size: '—' },
  { name: 'README.md', isDir: false, size: '3.2 KB' },
]

const filtered = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return entries
  return entries.filter((e) => e.name.toLowerCase().includes(q))
})

useAppHeader({
  refresh: {
    title: '刷新窗口内容',
    handler: async () => {
      await new Promise((r) => setTimeout(r, 420))
      refreshCount.value++
      toast.success(`窗口内容已刷新（第 ${refreshCount.value} 次）`)
    },
  },
})
</script>
