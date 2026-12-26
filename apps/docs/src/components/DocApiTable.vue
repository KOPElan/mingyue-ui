<template>
  <div v-if="hasAny" class="my-stack" data-gap="lg">
    <section v-if="props.props && props.props.length > 0" class="my-stack" data-gap="sm">
      <h3 class="my-section-title">属性（Props）</h3>
      <MyDataTable :columns="propColumns" :rows="props.props" row-key="name" min-width="680px">
        <template #cell-name="{ value }">
          <code class="my-code">{{ value }}</code>
        </template>
        <template #cell-type="{ value }">
          <code style="font-family: var(--my-font-mono); font-size: 0.76rem; color: var(--my-fg); overflow-wrap: anywhere;">{{ value }}</code>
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
      <MyDataTable :columns="eventColumns" :rows="events" row-key="name" min-width="680px">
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
      <MyDataTable :columns="slotColumns" :rows="slots" row-key="name" min-width="680px">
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
  { key: 'name', label: '属性', width: '20%', minWidth: '130px' },
  { key: 'type', label: '类型', width: '32%', minWidth: '220px' },
  { key: 'default', label: '默认值', width: '14%', minWidth: '100px' },
  { key: 'desc', label: '说明', minWidth: '220px' },
]

const eventColumns: MyTableColumn[] = [
  { key: 'name', label: '事件名', width: '24%', minWidth: '150px' },
  { key: 'payload', label: '参数签名', width: '34%', minWidth: '220px' },
  { key: 'desc', label: '说明', minWidth: '220px' },
]

const slotColumns: MyTableColumn[] = [
  { key: 'name', label: '插槽名', width: '28%', minWidth: '160px' },
  { key: 'desc', label: '说明', minWidth: '260px' },
]
</script>
