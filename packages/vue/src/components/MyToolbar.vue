<template>
  <div class="my-toolbar" role="group" :aria-label="label" :data-sticky="sticky || undefined">
    <div v-if="$slots.default" class="my-toolbar-start"><slot /></div>
    <div ref="area" class="my-toolbar-area">
      <div ref="row" class="my-toolbar-row">
        <MyButton v-for="item in actions" :key="item.id" size="sm"
          :data-overflow="!visible.has(item.id) || undefined" :disabled="item.disabled"
          :variant="item.tone === 'danger' ? 'danger' : 'secondary'" @click="emit('select', item)">
          <slot name="icon" :item="item" />{{ item.label }}
        </MyButton>
        <div ref="more" :data-overflow="!overflow.length || undefined">
          <MyMenu v-if="overflow.length" :label="moreLabel" :items="overflow"
            placement="bottom-end" @select="select">
            <template #icon="{ item }"><slot name="icon" :item="byId.get(item.id)!" /></template>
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
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import MyButton from './MyButton.vue'
import MyMenu, { type MyMenuItem } from './MyMenu.vue'
import { useLocaleText } from '../composables/locale'

export interface MyToolbarAction { id: string; label: string; tone?: 'default' | 'danger'; disabled?: boolean; priority?: number }
const props = withDefaults(defineProps<{
  actions?: MyToolbarAction[]
  label?: string
  moreLabel?: string
  sticky?: boolean
}>(), { actions: () => [] })
const moreLabel = useLocaleText(() => props.moreLabel, 'more')
const emit = defineEmits<{ select: [action: MyToolbarAction] }>()
const area = ref<HTMLElement | null>(null)
const row = ref<HTMLElement | null>(null)
const more = ref<HTMLElement | null>(null)
const visible = ref(new Set<string>())
const overflow = computed(() => props.actions.filter(item => !visible.value.has(item.id)))
const byId = computed(() => new Map(props.actions.map(item => [item.id, item])))
function select(item: MyMenuItem) {
  const action = byId.value.get(item.id)
  if (action) emit('select', action)
}

// Keep hidden buttons measurable, including when fonts or translated labels change.
function measure() {
  if (!row.value || !area.value || !more.value) return
  const width = area.value.getBoundingClientRect().width
  const gap = parseFloat(getComputedStyle(row.value).columnGap) || 0
  const buttons = Array.from(row.value.children).slice(0, -1)
  const shown = new Set<string>()
  const widths = buttons.map(el => el.getBoundingClientRect().width + gap)
  if (widths.reduce((a, b) => a + b, -gap) <= width) {
    visible.value = new Set(props.actions.map(item => item.id))
    return
  }
  let room = width - more.value.getBoundingClientRect().width
  // Rank for admission only. Keep the authored order in both surfaces.
  const ranked = props.actions.map(({ id, priority = 0 }, i) => ({ id, priority, size: widths[i]! }))
  for (const { id, size } of ranked.sort((a, b) => b.priority - a.priority)) {
    if (size > room) continue
    room -= size
    shown.add(id)
  }
  visible.value = shown
}
let observer: ResizeObserver | undefined
watch([row, () => props.actions.map(item => [item.id, item.priority])], () => {
  observer?.disconnect()
  if (typeof ResizeObserver === 'undefined' || !row.value || !area.value) return
  observer = new ResizeObserver(measure)
  observer.observe(area.value)
  for (const child of row.value.children) observer.observe(child)
  measure()
}, { flush: 'post' })
onBeforeUnmount(() => observer?.disconnect())
</script>
