<template>
  <div class="my-toolbar" role="group" :aria-label="label" :data-sticky="sticky || undefined">
    <div v-if="$slots.default" class="my-toolbar-start"><slot /></div>
    <div ref="area" class="my-toolbar-area">
      <div ref="row" class="my-toolbar-row">
        <MyButton v-for="(item, i) in actions" :key="item.id" size="sm"
          :data-overflow="i >= visible || undefined" :disabled="item.disabled"
          :variant="item.tone === 'danger' ? 'danger' : 'secondary'" @click="emit('select', item)">
          {{ item.label }}
        </MyButton>
        <div ref="more" :data-overflow="visible >= actions.length || undefined">
          <MyMenu v-if="visible < actions.length" :label="moreLabel" :items="actions.slice(visible)"
            placement="bottom-end" @select="select">
            <template #trigger="{ open }">
              <MyButton size="icon-sm" :aria-label="moreLabel" aria-haspopup="menu" :aria-expanded="open">•••</MyButton>
            </template>
          </MyMenu>
          <MyButton v-else size="icon-sm" disabled aria-hidden="true">•••</MyButton>
        </div>
      </div>
    </div>
    <div v-if="$slots.end" class="my-toolbar-end"><slot name="end" /></div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'
import MyButton from './MyButton.vue'
import MyMenu, { type MyMenuItem } from './MyMenu.vue'
import { localeDefault } from '../composables/locale'

export interface MyToolbarAction { id: string; label: string; tone?: 'default' | 'danger'; disabled?: boolean }
const props = withDefaults(defineProps<{
  actions?: MyToolbarAction[]
  label?: string
  moreLabel?: string
  sticky?: boolean
}>(), { actions: () => [], moreLabel: localeDefault('more') })
const emit = defineEmits<{ select: [action: MyToolbarAction] }>()
const area = ref<HTMLElement | null>(null)
const row = ref<HTMLElement | null>(null)
const more = ref<HTMLElement | null>(null)
const visible = ref(0)
function select(item: MyMenuItem) {
  const action = props.actions.find(a => a.id === item.id)
  if (action) emit('select', action)
}

// Keep hidden buttons measurable, including when fonts or translated labels change.
function measure() {
  if (!row.value || !area.value || !more.value) return
  const width = area.value.getBoundingClientRect().width
  const gap = parseFloat(getComputedStyle(row.value).columnGap) || 0
  const buttons = Array.from(row.value.children).slice(0, -1)
  let room = width
  const widths = buttons.map(el => el.getBoundingClientRect().width + gap)
  if (widths.reduce((a, b) => a + b, -gap) <= room) {
    visible.value = widths.length
    return
  }
  room -= more.value.getBoundingClientRect().width
  let count = 0
  for (const size of widths) {
    if (room < size) break
    room -= size
    count++
  }
  visible.value = count
}
let observer: ResizeObserver | undefined
watch([row, () => props.actions.map(item => item.id)], () => {
  observer?.disconnect()
  if (typeof ResizeObserver === 'undefined' || !row.value || !area.value) return
  observer = new ResizeObserver(measure)
  observer.observe(area.value)
  for (const child of row.value.children) observer.observe(child)
  measure()
}, { flush: 'post' })
onBeforeUnmount(() => observer?.disconnect())
</script>
