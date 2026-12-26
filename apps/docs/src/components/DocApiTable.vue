<template>
  <div v-if="hasAny" style="display: flex; flex-direction: column; gap: 1.25rem;">
    <section v-if="props.props && props.props.length > 0">
      <h3 class="docs-section-title">Props</h3>
      <div class="my-table-wrap">
        <table class="my-table">
          <thead>
            <tr>
              <th>属性</th>
              <th>类型</th>
              <th>默认值</th>
              <th>说明</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in props.props" :key="row.name">
              <td><code>{{ row.name }}</code></td>
              <td><code style="color: var(--my-accent-soft-text);">{{ row.type }}</code></td>
              <td style="color: var(--my-fg-muted);"><code>{{ row.default ?? '—' }}</code></td>
              <td style="color: var(--my-fg-muted);">{{ row.desc }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section v-if="events && events.length > 0">
      <h3 class="docs-section-title">Events</h3>
      <div class="my-table-wrap">
        <table class="my-table">
          <thead>
            <tr>
              <th>事件名</th>
              <th>参数签名</th>
              <th>说明</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="ev in events" :key="ev.name">
              <td><code>{{ ev.name }}</code></td>
              <td><code style="color: var(--my-accent-soft-text);">{{ ev.payload }}</code></td>
              <td style="color: var(--my-fg-muted);">{{ ev.desc }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section v-if="slots && slots.length > 0">
      <h3 class="docs-section-title">Slots</h3>
      <div class="my-table-wrap">
        <table class="my-table">
          <thead>
            <tr>
              <th>插槽名</th>
              <th>说明</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="slot in slots" :key="slot.name">
              <td><code>{{ slot.name }}</code></td>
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
