<template>
  <div v-if="hasAny" class="my-stack" data-gap="lg">
    <section v-if="props.props && props.props.length > 0" class="my-stack" data-gap="sm">
      <h3 class="my-section-title">属性（Props）</h3>
      <MyDataTable :columns="propColumns" :rows="props.props" row-key="name">
        <template #cell-name="{ value }">
          <code class="my-code">{{ value }}</code>
        </template>
        <template #cell-type="{ value }">
          <code style="font-family: var(--my-font-mono); font-size: 0.76rem; color: var(--my-fg);">{{ value }}</code>
        </template>
        <template #cell-default="{ value }">
          <code style="font-family: var(--my-font-mono); font-size: 0.76rem; color: var(--my-fg-muted);">{{ value ?? '—' }}</code>
        </template>
        <template #cell-desc="{ value }">
          <span style="color: var(--my-fg-muted);">{{ value }}</span>
        </template>
      </MyDataTable>
    </section>

    <section v-if="events && events.length > 0" class="my-stack" data-gap="sm">
      <h3 class="my-section-title">事件（Events）</h3>
      <MyDataTable :columns="eventColumns" :rows="events" row-key="name">
        <template #cell-name="{ value }">
          <code class="my-code">{{ value }}</code>
        </template>
        <template #cell-payload="{ value }">
          <code style="font-family: var(--my-font-mono); font-size: 0.76rem; color: var(--my-fg);">{{ value }}</code>
        </template>
        <template #cell-desc="{ value }">
          <span style="color: var(--my-fg-muted);">{{ value }}</span>
        </template>
      </MyDataTable>
    </section>

    <section v-if="slots && slots.length > 0" class="my-stack" data-gap="sm">
      <h3 class="my-section-title">插槽（Slots）</h3>
      <MyDataTable :columns="slotColumns" :rows="slots" row-key="name">
        <template #cell-name="{ value }">
          <code class="my-code">{{ value }}</code>
        </template>
        <template #cell-desc="{ value }">
          <span style="color: var(--my-fg-muted);">{{ value }}</span>
        </template>
      </MyDataTable>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { MyDataTable, type MyTableColumn } from '@mingyue-ui/vue'
import type { ApiEventRow, ApiPropRow, ApiSlotRow } from '../data/docPages'

const props = defineProps<{
  props?: ApiPropRow[]
  events?: ApiEventRow[]
  slots?: ApiSlotRow[]
}>()

const hasAny = computed(
  () =>
    (props.props && props.props.length > 0) ||
    (props.events && props.events.length > 0) ||
    (props.slots && props.slots.length > 0),
)

const propColumns: MyTableColumn[] = [
  { key: 'name', label: '属性', width: '24%' },
  { key: 'type', label: '类型', width: '28%' },
  { key: 'default', label: '默认值', width: '14%' },
  { key: 'desc', label: '说明' },
]

const eventColumns: MyTableColumn[] = [
  { key: 'name', label: '事件名', width: '28%' },
  { key: 'payload', label: '参数签名', width: '32%' },
  { key: 'desc', label: '说明' },
]

const slotColumns: MyTableColumn[] = [
  { key: 'name', label: '插槽名', width: '28%' },
  { key: 'desc', label: '说明' },
]
</script>
