<template>
  <div ref="root" role="tree" :aria-label="label" class="my-tree">
    <div v-for="(entry, index) in visible" :key="entry.node.key" role="treeitem"
      :aria-level="entry.depth" :aria-posinset="entry.position" :aria-setsize="entry.total"
      :aria-expanded="entry.branch ? entry.open : undefined" :aria-selected="entry.node.key === modelValue"
      :aria-disabled="entry.disabled || undefined" :aria-checked="checkable ? state(entry) : undefined"
      :tabindex="entry.node.key === tabKey ? 0 : -1" class="my-tree-item"
      :style="{ '--my-depth': entry.depth - 1 }" @focus="focused = entry.node.key"
      @click="activate(entry, index)" @keydown="navigate($event, entry, index)">
      <span class="my-tree-arrow" aria-hidden="true" @click.stop="entry.branch ? toggle(entry, index) : activate(entry, index)">
        <svg v-if="entry.branch" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
        </svg>
      </span>
      <input v-if="checkable" type="checkbox" tabindex="-1" aria-hidden="true" class="my-checkbox"
        :checked="state(entry) === true" :indeterminate.prop="state(entry) === 'mixed'"
        :disabled="entry.disabled || !entry.leaves.length" @mousedown.prevent @click.stop="check(entry, index)" />
      <slot name="icon" :node="entry.node" :expanded="entry.open" />
      <span class="my-tree-label"><slot :node="entry.node" :expanded="entry.open">{{ entry.node.label }}</slot></span>
    </div>
    <div v-if="!visible.length" class="my-menu-label"><slot name="empty">{{ emptyText }}</slot></div>
  </div>
</template>
<script setup lang="ts">
import { useLocaleText } from '../composables/locale'
import { computed, ref } from 'vue'

export type MyTreeKey = string | number
export interface MyTreeNode {
  key: MyTreeKey
  label: string
  disabled?: boolean
  children?: MyTreeNode[]
}
interface Entry {
  node: MyTreeNode
  parent?: Entry
  depth: number
  position: number
  total: number
  open: boolean
  branch: boolean
  disabled: boolean
  leaves: MyTreeKey[]
}
const props = defineProps<{
  nodes: MyTreeNode[]
  label?: string
  emptyText?: string
  checkable?: boolean
}>()
const label = useLocaleText(() => props.label, 'tree')
const emptyText = useLocaleText(() => props.emptyText, 'empty')
const modelValue = defineModel<MyTreeKey | null>({ default: null })
const expanded = defineModel<MyTreeKey[]>('expandedKeys', { default: () => [] })
const checked = defineModel<MyTreeKey[]>('checkedKeys', { default: () => [] })
const emit = defineEmits<{ select: [node: MyTreeNode] }>()
const root = ref<HTMLElement>()
const focused = ref<MyTreeKey>()
const visible = computed(() => {
  const rows: Entry[] = []
  const keys = new Set(expanded.value)
  function walk(nodes: MyTreeNode[], parent?: Entry, shown = true) {
    nodes.forEach((node, i) => {
      const branch = !!node.children?.length
      const disabled = !!(parent?.disabled || node.disabled)
      const entry: Entry = {
        node, parent, depth: (parent?.depth ?? 0) + 1, position: i + 1, total: nodes.length,
        branch, open: branch && keys.has(node.key), disabled, leaves: [],
      }
      if (shown) rows.push(entry)
      if (branch && (props.checkable || (shown && entry.open))) walk(node.children!, entry, shown && entry.open)
      if (props.checkable && !disabled) {
        if (!branch) entry.leaves.push(node.key)
        if (parent) for (const key of entry.leaves) parent.leaves.push(key)
      }
    })
  }
  walk(props.nodes)
  return rows
})
const tabKey = computed(() => {
  const rows = visible.value
  return (rows.find(e => e.node.key === focused.value) ??
    rows.find(e => e.node.key === modelValue.value) ?? rows[0])?.node.key
})
const checkedSet = computed(() => new Set(checked.value))
function state(entry: Entry) {
  const count = entry.leaves.filter(key => checkedSet.value.has(key)).length
  return !count ? false : count === entry.leaves.length ? true : 'mixed'
}
function focus(index: number) {
  root.value?.querySelectorAll<HTMLElement>('[role=treeitem]')[index]?.focus()
}
function toggle(entry: Entry, index: number) {
  focus(index)
  if (!entry.branch || entry.disabled) return
  const key = entry.node.key
  expanded.value = entry.open ? expanded.value.filter(v => v !== key) : [...expanded.value, key]
}
function check(entry: Entry, index: number) {
  focus(index)
  if (entry.disabled || !entry.leaves.length) return
  const next = new Set(checked.value)
  const remove = state(entry) === true
  for (const key of entry.leaves) remove ? next.delete(key) : next.add(key)
  checked.value = [...next]
}
function activate(entry: Entry, index: number) {
  focus(index)
  if (entry.disabled) return
  modelValue.value = entry.node.key
  emit('select', entry.node)
  if (entry.branch) toggle(entry, index)
}
function navigate(event: KeyboardEvent, entry: Entry, index: number) {
  if (event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return
  switch (event.key) {
    case 'ArrowUp': focus(index - 1); break
    case 'ArrowDown': focus(index + 1); break
    case 'Home': focus(0); break
    case 'End': focus(visible.value.length - 1); break
    case 'ArrowRight':
      if (entry.open) focus(index + 1)
      else toggle(entry, index)
      break
    case 'ArrowLeft':
      if (entry.open) toggle(entry, index)
      else if (entry.parent) focus(visible.value.indexOf(entry.parent))
      break
    case ' ': props.checkable ? check(entry, index) : activate(entry, index); break
    case 'Enter': activate(entry, index); break
    default: return
  }
  event.preventDefault()
}
</script>
