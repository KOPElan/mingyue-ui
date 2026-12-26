<template>
  <div
    class="my-table-wrap"
    :style="maxHeight ? { maxHeight, overflowY: 'auto' } : undefined"
  >
    <table class="my-table" :style="minWidth ? { minWidth } : undefined">
      <thead>
        <tr>
          <th v-if="selectable" style="width: 40px;">
            <input
              type="checkbox"
              class="my-checkbox"
              aria-label="全选"
              :checked="allSelected"
              :indeterminate.prop="someSelected"
              :disabled="rows.length === 0 || loading"
              @change="toggleAll"
            />
          </th>
          <th
            v-for="col in columns"
            :key="col.key"
            :style="{
              width: col.width || undefined,
              minWidth: col.minWidth || undefined,
              textAlign: col.align || 'left',
            }"
          >
            {{ col.label }}
          </th>
        </tr>
      </thead>

      <tbody>
        <template v-if="loading">
          <tr v-for="n in 3" :key="`sk-${n}`">
            <td :colspan="colSpan">
              <div class="my-skeleton" style="height: 14px; width: 100%;" />
            </td>
          </tr>
        </template>

        <template v-else-if="rows.length === 0">
          <tr>
            <td :colspan="colSpan" style="padding: 0;">
              <slot name="empty">
                <MyEmptyState :title="emptyTitle" :description="emptyDescription" compact />
              </slot>
            </td>
          </tr>
        </template>

        <template v-else>
          <tr
            v-for="(row, rowIdx) in rows"
            :key="String(getRowKey(row, rowIdx))"
            :data-selected="isSelected(row, rowIdx) ? 'true' : undefined"
            @click="emit('row-click', row, rowIdx)"
          >
            <td v-if="selectable" @click.stop>
              <input
                type="checkbox"
                class="my-checkbox"
                :aria-label="`选择第 ${rowIdx + 1} 行`"
                :checked="isSelected(row, rowIdx)"
                @change="toggleRow(getRowKey(row, rowIdx))"
              />
            </td>
            <td
              v-for="col in columns"
              :key="col.key"
              :style="{
                minWidth: col.minWidth || undefined,
                textAlign: col.align || 'left',
              }"
            >
              <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]" :index="rowIdx">
                {{ row[col.key] ?? '—' }}
              </slot>
            </td>
          </tr>
        </template>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import MyEmptyState from './MyEmptyState.vue'

export interface MyTableColumn {
  key: string
  label: string
  width?: string
  minWidth?: string
  align?: 'left' | 'center' | 'right'
}

const props = withDefaults(
  defineProps<{
    columns: MyTableColumn[]
    rows: Record<string, any>[]
    rowKey?: string
    selectable?: boolean
    selectedKeys?: Array<string | number>
    loading?: boolean
    emptyTitle?: string
    emptyDescription?: string
    maxHeight?: string
    minWidth?: string
  }>(),
  {
    rowKey: 'id',
    selectable: false,
    selectedKeys: () => [],
    loading: false,
    emptyTitle: '暂无数据',
    emptyDescription: '',
    maxHeight: '',
    minWidth: '',
  },
)

const emit = defineEmits<{
  'update:selectedKeys': [keys: Array<string | number>]
  'row-click': [row: Record<string, any>, index: number]
}>()

const colSpan = computed(() => props.columns.length + (props.selectable ? 1 : 0))

function getRowKey(row: Record<string, any>, idx: number): string | number {
  const val = row[props.rowKey]
  return val !== undefined && val !== null ? (val as string | number) : idx
}

const selectedSet = computed(() => new Set(props.selectedKeys))
const allKeys = computed(() => props.rows.map((r, i) => getRowKey(r, i)))
const allSelected = computed(
  () => allKeys.value.length > 0 && allKeys.value.every((k) => selectedSet.value.has(k)),
)
const someSelected = computed(
  () => !allSelected.value && allKeys.value.some((k) => selectedSet.value.has(k)),
)

function isSelected(row: Record<string, any>, idx: number): boolean {
  return selectedSet.value.has(getRowKey(row, idx))
}

function toggleAll() {
  emit('update:selectedKeys', allSelected.value ? [] : [...allKeys.value])
}

function toggleRow(key: string | number) {
  const next = new Set(props.selectedKeys)
  if (next.has(key)) next.delete(key)
  else next.add(key)
  emit('update:selectedKeys', Array.from(next))
}
</script>
