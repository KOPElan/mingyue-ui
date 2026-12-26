<template>
  <div v-if="hasAny" class="my-panel docs-api-card" style="display: flex; flex-direction: column; gap: 1.5rem;">
    <section v-if="props.props && props.props.length > 0">
      <h3 class="docs-section-title">属性（Props）</h3>
      <div class="my-table-wrap">
        <table class="my-table">
          <thead>
            <tr>
              <th style="width: 24%;">属性</th>
              <th style="width: 28%;">类型</th>
              <th style="width: 14%;">默认值</th>
              <th>说明</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in props.props" :key="row.name">
              <td><code class="my-code">{{ row.name }}</code></td>
              <td><code style="font-family: var(--my-font-mono); font-size: 0.76rem; color: var(--my-fg);">{{ row.type }}</code></td>
              <td style="color: var(--my-fg-muted);"><code style="font-family: var(--my-font-mono); font-size: 0.76rem;">{{ row.default ?? '—' }}</code></td>
              <td style="color: var(--my-fg-muted);">{{ row.desc }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section v-if="events && events.length > 0">
      <h3 class="docs-section-title">事件（Events）</h3>
      <div class="my-table-wrap">
        <table class="my-table">
          <thead>
            <tr>
              <th style="width: 28%;">事件名</th>
              <th style="width: 32%;">参数签名</th>
              <th>说明</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="ev in events" :key="ev.name">
              <td><code class="my-code">{{ ev.name }}</code></td>
              <td><code style="font-family: var(--my-font-mono); font-size: 0.76rem; color: var(--my-fg);">{{ ev.payload }}</code></td>
              <td style="color: var(--my-fg-muted);">{{ ev.desc }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section v-if="slots && slots.length > 0">
      <h3 class="docs-section-title">插槽（Slots）</h3>
      <div class="my-table-wrap">
        <table class="my-table">
          <thead>
            <tr>
              <th style="width: 28%;">插槽名</th>
              <th>说明</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="slot in slots" :key="slot.name">
              <td><code class="my-code">{{ slot.name }}</code></td>
              <td style="color: var(--my-fg-muted);">{{ slot.desc }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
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
</script>
