<template>
  <div class="my-stack" data-gap="lg">
    <MyAlert tone="info" title="纯 HTML / Core CSS 开发者快速入口">
      引入 <code>@mingyue-ui/core/css</code> 后即可直接使用下表全部 <code>my-*</code> 类名。点击类名复制选择器，点击「复制 HTML」直接获取可运行片段。
    </MyAlert>

    <div class="my-stack" data-gap="sm">
      <div class="my-row" style="justify-content: space-between; gap: 0.75rem;">
        <MySearchInput
          v-model="query"
          placeholder="搜索类名、属性或用途（如 .my-btn、data-tone、stat）…"
          style="flex: 1; min-width: 240px; max-width: 440px;"
        />
        <span style="font-size: 0.8125rem; color: var(--my-fg-muted); white-space: nowrap;">
          共 {{ filteredItems.length }} / {{ CSS_REF_ITEMS.length }} 项
        </span>
      </div>

      <div class="my-row">
        <MyChip
          v-for="cat in CSS_REF_CATEGORIES"
          :key="cat.id"
          :active="activeCategory === cat.id"
          @click="activeCategory = cat.id"
        >
          {{ cat.label }}
        </MyChip>
      </div>
    </div>

    <MyDataTable
      :columns="columns"
      :rows="filteredItems"
      row-key="selector"
      min-width="720px"
      empty-title="未找到匹配的类名"
      empty-description="尝试清空搜索词或切换其他分类。"
    >
      <template #cell-selector="{ value }">
        <button
          type="button"
          class="my-btn"
          data-variant="ghost"
          data-size="xs"
          style="font-family: var(--my-font-mono); padding: 0 0.45rem; height: auto; min-height: 24px; text-align: left; white-space: normal; word-break: break-word; border: 1px solid var(--my-canvas-border); background: var(--my-canvas-sub);"
          title="点击复制选择器"
          @click="copyText(value, `已复制 ${value}`)"
        >
          {{ value }}
        </button>
      </template>

      <template #cell-attrs="{ value }">
        <code
          style="font-family: var(--my-font-mono); font-size: 0.74rem; color: var(--my-fg-muted); overflow-wrap: anywhere;"
        >
          {{ value || '—' }}
        </code>
      </template>

      <template #cell-summary="{ value }">
        <span style="font-size: 0.8125rem; color: var(--my-fg); line-height: 1.5;">{{ value }}</span>
      </template>

      <template #cell-actions="{ row }">
        <div class="my-row" style="flex-wrap: nowrap; gap: 0.25rem;">
          <MyButton
            variant="soft"
            size="xs"
            @click="copyText(row.snippet, `已复制 ${row.selector} HTML`)"
          >
            复制 HTML
          </MyButton>
          <MyButton
            v-if="row.docPageId"
            variant="ghost"
            size="xs"
            @click="$emit('navigate', row.docPageId)"
          >
            示例
          </MyButton>
        </div>
      </template>
    </MyDataTable>

    <DocDemoCard
      title="纯 CSS 原语实时预览"
      description="以下布局与数据原语无需 Vue 组件，引入 @mingyue-ui/core/css 即可在原生 HTML 中直接使用。"
      :html-code="primitivesHtml"
    >
      <div class="my-stack">
        <div class="my-grid-3">
          <div class="my-stat-card">
            <span class="my-stat-label">在线节点</span>
            <span class="my-stat-value">12</span>
            <span class="my-stat-sub">.my-stat-card</span>
          </div>
          <div class="my-stat-card">
            <span class="my-stat-label">响应耗时</span>
            <span class="my-stat-value">18ms</span>
            <span class="my-stat-sub">tabular-nums 等宽对齐</span>
          </div>
          <div class="my-stat-card">
            <span class="my-stat-label">加载状态</span>
            <div class="my-row" style="margin-top: 0.25rem;">
              <span class="my-spinner" data-size="sm" />
              <div class="my-skeleton" style="height: 12px; flex: 1;" />
            </div>
            <span class="my-stat-sub">.my-spinner + .my-skeleton</span>
          </div>
        </div>

        <div class="my-grid-2">
          <div class="my-kv-list">
            <div class="my-kv-row">
              <span class="my-kv-key">快捷搜索</span>
              <span class="my-kv-val"><kbd class="my-kbd">⌘K</kbd></span>
            </div>
            <div class="my-kv-row">
              <span class="my-kv-key">样式前缀</span>
              <span class="my-kv-val"><code class="my-code">my-</code></span>
            </div>
          </div>

          <div class="my-panel" style="padding: 0.5rem;">
            <div class="my-list-row" data-selected="true">
              <span style="font-size: 0.8125rem; font-weight: 500;">选中列表行</span>
              <span class="my-badge" data-tone="accent">.my-list-row</span>
            </div>
            <hr class="my-hr" style="margin: 0.25rem 0;" />
            <div class="my-list-row">
              <span style="font-size: 0.8125rem; color: var(--my-fg-muted);">普通列表行（悬浮高亮）</span>
              <span class="my-badge">默认</span>
            </div>
          </div>
        </div>
      </div>
    </DocDemoCard>

    <div class="my-table-wrap">
      <table class="my-table" style="min-width: 560px;">
        <thead>
          <tr>
            <th style="width: 24%;">Token 组</th>
            <th style="width: 44%;">常用变量</th>
            <th>用途说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code class="my-code">高度标尺</code></td>
            <td><code>--my-h-xs / --my-h-sm / --my-h-md / --my-h-lg</code></td>
            <td style="color: var(--my-fg-muted);">统一 26 / 32 / 36 / 42px 控件基线</td>
          </tr>
          <tr>
            <td><code class="my-code">间距与圆角</code></td>
            <td><code>--my-space-1..8 / --my-radius-sm..xl / --my-radius-pill</code></td>
            <td style="color: var(--my-fg-muted);">卡片、间距与全圆角胶囊尺度</td>
          </tr>
          <tr>
            <td><code class="my-code">光学玻璃</code></td>
            <td><code>--my-lg-blur / --my-lg-tint-rgb / --my-lg-tint-alpha</code></td>
            <td style="color: var(--my-fg-muted);">全局折射、透明度与明暗 tint 变量</td>
          </tr>
          <tr>
            <td><code class="my-code">语义色</code></td>
            <td><code>--my-accent-* / --my-info-* / --my-success-* / --my-warning-* / --my-danger-*</code></td>
            <td style="color: var(--my-fg-muted);">跟随 <code>html.light</code> 与强调色切换</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  MyAlert,
  MyButton,
  MyChip,
  MyDataTable,
  MySearchInput,
  useToast,
  type MyTableColumn,
} from '@mingyue-ui/vue'
import DocDemoCard from './DocDemoCard.vue'
import {
  CSS_REF_CATEGORIES,
  CSS_REF_ITEMS,
  type CssRefCategory,
} from '../data/cssReference'

defineEmits<{
  navigate: [id: string]
}>()

const toast = useToast()
const query = ref('')
const activeCategory = ref<'all' | CssRefCategory>('all')

const columns: MyTableColumn[] = [
  { key: 'selector', label: '类名 / 选择器', width: '26%', minWidth: '180px' },
  { key: 'attrs', label: '属性与修饰符', width: '26%', minWidth: '180px' },
  { key: 'summary', label: '用途说明', minWidth: '210px' },
  { key: 'actions', label: '操作', width: '136px', minWidth: '136px' },
]

const filteredItems = computed(() => {
  const q = query.value.trim().toLowerCase()
  return CSS_REF_ITEMS.filter((item) => {
    if (activeCategory.value !== 'all' && item.category !== activeCategory.value) {
      return false
    }
    if (!q) return true
    return (
      item.selector.toLowerCase().includes(q) ||
      (item.attrs || '').toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q)
    )
  })
})

async function copyText(text: string, msg: string) {
  try {
    await navigator.clipboard.writeText(text)
    toast.success(msg)
  } catch {
    toast.info(msg)
  }
}

const primitivesHtml = `<div class="my-grid-3">
  <div class="my-stat-card">
    <span class="my-stat-label">在线节点</span>
    <span class="my-stat-value">12</span>
    <span class="my-stat-sub">.my-stat-card</span>
  </div>
  <div class="my-stat-card">
    <span class="my-stat-label">加载状态</span>
    <div class="my-row">
      <span class="my-spinner" data-size="sm"></span>
      <div class="my-skeleton" style="height: 12px; flex: 1;"></div>
    </div>
  </div>
</div>

<div class="my-kv-list">
  <div class="my-kv-row">
    <span class="my-kv-key">快捷搜索</span>
    <span class="my-kv-val"><kbd class="my-kbd">⌘K</kbd></span>
  </div>
</div>

<div class="my-list-row" data-selected="true">
  <span>选中列表行</span>
  <span class="my-badge" data-tone="accent">.my-list-row</span>
</div>
<hr class="my-hr" />`
</script>
