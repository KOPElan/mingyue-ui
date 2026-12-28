<template>
  <MyPopover
    :open="open && !!items.length"
    :anchor="anchor"
    :placement="placement"
    :offset="offset"
    @update:open="open = $event"
  >
    <div :id="id" ref="list" role="listbox" :aria-label="label" class="my-menu my-menu-panel my-suggestion-list">
      <div v-if="$slots.header" class="my-menu-label"><slot name="header" /></div>
      <button
        v-for="(item, index) in items"
        :key="index"
        :id="id + '-' + index"
        type="button"
        role="option"
        tabindex="-1"
        class="my-menu-item"
        :aria-selected="activeIndex === index"
        @mouseenter="activeIndex = index"
        @mousedown.prevent
        @click="select(index)"
      >
        <slot :item="item" :index="index">{{ item.label }}</slot>
      </button>
    </div>
  </MyPopover>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import MyPopover, { type MyPopoverAnchor, type MyPopoverPlacement } from './MyPopover.vue'

const props = withDefaults(defineProps<{
  id: string
  label: string
  anchor: MyPopoverAnchor | null
  items: Record<string, any>[]
  placement?: MyPopoverPlacement
  offset?: number
  selectOnTab?: boolean
}>(), { placement: 'bottom-start', offset: 6 })

const open = defineModel<boolean>('open', { required: true })
const activeIndex = defineModel<number>('activeIndex', { default: 0 })
const emit = defineEmits<{ select: [item: Record<string, any>, index: number] }>()
const list = ref<HTMLElement | null>(null)

watch(() => props.items.length, length => {
  if (activeIndex.value >= length) activeIndex.value = 0
})
watch(activeIndex, index => {
  list.value?.querySelectorAll<HTMLElement>('[role="option"]')[index]?.scrollIntoView?.({ block: 'nearest' })
}, { flush: 'post' })

function select(index: number) {
  const item = props.items[index]
  if (!item) return
  emit('select', item, index)
  open.value = false
}

// The caller forwards keys from its input, preserving the caret and any editor-specific shortcuts.
function handleKeydown(event: KeyboardEvent): boolean {
  const count = props.items.length
  if (!open.value || !count || event.isComposing || event.defaultPrevented) return false
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    activeIndex.value = (activeIndex.value + (event.key === 'ArrowUp' ? -1 : 1) + count) % count
  } else if (event.key === 'Enter' || (event.key === 'Tab' && props.selectOnTab)) {
    select(activeIndex.value)
  } else {
    return false
  }
  event.preventDefault()
  event.stopPropagation()
  return true
}
defineExpose({ handleKeydown })
</script>
