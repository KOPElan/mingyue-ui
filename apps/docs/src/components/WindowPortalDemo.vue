<template>
  <div class="my-stack">
    <MyHeaderPortal position="center">
      <MySearchInput class="my-field-width"
        v-model="filterText"
        variant="glass"
        size="sm"
        placeholder="通过 MyHeaderPortal 投射到窗口标题栏中央…"
      />
    </MyHeaderPortal>

    <MyAlert tone="info" title="HeaderPortal 与 useAppHeader 已联动">
      上方居中的搜索框由子组件通过 <code class="my-code">&lt;MyHeaderPortal position="center"&gt;</code> 投射；右上角自动出现的刷新按钮由子组件调用 <code class="my-code">useAppHeader({ refresh })</code> 注册（已刷新 {{ refreshCount }} 次）。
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
            <td>
              <span class="my-row">
                <Folder class="my-caution" v-if="entry.isDir" :size="15" />
                <FileText class="my-muted" v-else :size="15" />
                <code class="my-mono my-sm">{{ entry.name }}</code>
              </span>
            </td>
            <td>
              <MyBadge :tone="entry.isDir ? 'warning' : 'info'">
                {{ entry.isDir ? '目录' : '文件' }}
              </MyBadge>
            </td>
            <td class="my-muted">{{ entry.size }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { FileText, Folder } from 'lucide-vue-next'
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
  { name: 'apps/playground/', isDir: true, size: '—' },
  { name: 'README.md', isDir: false, size: '3.4 KB' },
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
