<template>
  <div
    class="my-table-wrap"
    :class="{ 'my-table-responsive': responsive, 'my-table-list': responsive === 'list' }"
    :style="maxHeight ? { maxHeight, overflowY: 'auto' } : undefined"
  >
    <table class="my-table" :aria-label="label" :aria-busy="loading || undefined" :style="minWidth ? { minWidth } : undefined">
      <thead>
        <tr>
          <th v-if="selectable" scope="col" class="my-table-check" style="width: 40px;">
            <input
              type="checkbox"
              class="my-checkbox"
              :aria-label="selectAllLabel"
              :checked="allSelected"
              :indeterminate.prop="someSelected"
              :disabled="rows.length === 0 || loading"
              @click="rememberClick"
              @change="toggleAll"
            />
            <span v-if="responsive" class="my-table-caption">{{ selectAllLabel }}</span>
          </th>
          <th scope="col"
            v-for="col in columns"
            :key="col.key"
            :class="col.class"
            :style="{
              width: col.width || undefined,
              minWidth: col.minWidth || undefined,
              textAlign: col.align || 'left',
            }"
          >
            <slot :name="`header-${col.key}`" :column="col">{{ col.label }}</slot>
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
            <td v-if="selectable" class="my-table-check" @click.stop>
              <input
                type="checkbox"
                class="my-checkbox"
                :aria-label="rowSelectLabel?.(row, rowIdx) ?? messages.row.replace('{n}', String(rowIdx + 1))"
                :checked="isSelected(row, rowIdx)"
                @click="rememberClick"
                @change="toggleRow(row, rowIdx, $event)"
              />
            </td>
            <td
              v-for="(col, i) in columns"
              :data-part="responsive === 'list' ? (i === 0 ? 'title' : col.key === actionColumn ? 'actions' : 'detail') : undefined"
              :key="col.key"
              :class="col.class"
              :style="{
                minWidth: col.minWidth || undefined,
                textAlign: col.align || 'left',
              }"
            >
              <span v-if="responsive" class="my-table-caption" aria-hidden="true">{{ col.label }}</span>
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
import { useLocaleText, useMingYueLocale } from '../composables/locale'
import { computed } from 'vue'
import MyEmptyState from './MyEmptyState.vue'

const { messages } = useMingYueLocale()

export interface MyTableColumn {
  key: string
  label: string
  class?: string
  width?: string
  minWidth?: string
  align?: 'left' | 'center' | 'right'
}

type Row = Record<string, any>
type Key = string | number

export type MyTableSelectionChange = {
  selected: boolean
  keys: Key[]
  event: MouseEvent | null
} & ({ scope: 'visible' } | { scope: 'row' | 'range'; row: Row; index: number; key: Key })

const props = withDefaults(
  defineProps<{
    responsive?: boolean | 'list'
    actionColumn?: string
    label?: string
    columns: MyTableColumn[]
    rows: Record<string, any>[]
    rowKey?: string | ((row: Row, index: number) => Key)
    selectAllLabel?: string
    rowSelectLabel?: (row: Row, index: number) => string
    preserveSelection?: boolean
    rangeSelection?: boolean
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
    emptyDescription: '',
    maxHeight: '',
    minWidth: '',
  },
)
const selectAllLabel = useLocaleText(() => props.selectAllLabel, 'selectAll')
const emptyTitle = useLocaleText(() => props.emptyTitle, 'empty')

const emit = defineEmits<{
  'update:selectedKeys': [keys: Array<string | number>]
  'selection-change': [change: MyTableSelectionChange]
  'row-click': [row: Record<string, any>, index: number]
}>()

const colSpan = computed(() => props.columns.length + (props.selectable ? 1 : 0))

function getRowKey(row: Record<string, any>, idx: number): string | number {
  const val = typeof props.rowKey === 'function' ? props.rowKey(row, idx) : row[props.rowKey]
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

// Native change events do not carry the modifiers of the click that toggled the checkbox.
let click: MouseEvent | null = null
function rememberClick(event: MouseEvent) {
  click = event
}
function takeClick(change: Event) {
  const event = click?.target === change.target ? click : null
  click = null
  return event
}

const anchor = defineModel<Key | null>('selectionAnchor', { default: null })

function toggleAll(change: Event) {
  const selected = !allSelected.value
  const keys = allKeys.value
  const next = new Set(props.preserveSelection ? props.selectedKeys : [])
  for (const key of keys) {
    if (selected) next.add(key)
    else next.delete(key)
  }
  emit('update:selectedKeys', Array.from(next))
  emit('selection-change', { scope: 'visible', selected, keys, event: takeClick(change) })
}

function toggleRow(row: Row, index: number, change: Event) {
  const event = takeClick(change)
  const key = getRowKey(row, index)
  const selected = !selectedSet.value.has(key)
  const start = props.rangeSelection && event?.shiftKey && anchor.value != null
    ? allKeys.value.indexOf(anchor.value) : -1
  const keys = start < 0 ? [key] : allKeys.value.slice(Math.min(start, index), Math.max(start, index) + 1)
  const next = new Set(props.selectedKeys)
  for (const id of keys) {
    if (selected) next.add(id)
    else next.delete(id)
  }
  if (props.rangeSelection) anchor.value = key
  emit('update:selectedKeys', Array.from(next))
  emit('selection-change', { scope: start < 0 ? 'row' : 'range', row, index, key, selected, keys, event })
}
</script>
