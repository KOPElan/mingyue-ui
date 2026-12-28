<template>
  <div ref="root" class="my-collapse">
    <div v-for="(item, index) in items" :key="item.key" class="my-collapse-item">
      <button type="button" class="my-collapse-toggle" :disabled="item.disabled"
        :aria-expanded="opened.has(item.key)" :aria-controls="prefix && prefix + index"
        @click="toggle(item)" @keydown="navigate">
        <span><slot name="title" :item="item" :open="opened.has(item.key)">{{ item.title }}</slot></span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="m4 6 4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
        </svg>
      </button>
      <div :id="prefix && prefix + index" class="my-collapse-body" :hidden="!opened.has(item.key)">
        <slot :item="item" :open="opened.has(item.key)">{{ item.content }}</slot>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
let sequence = 0
</script>
<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
export interface MyCollapseItem {
  key: string | number
  title: string
  content?: string
  disabled?: boolean
}
const props = defineProps<{ items: MyCollapseItem[]; accordion?: boolean }>()
const keys = defineModel<MyCollapseItem['key'][]>({ default: () => [] })
const root = ref<HTMLElement>()
const prefix = ref<string>()
onMounted(() => { prefix.value = 'my-collapse-' + ++sequence + '-' })
const opened = computed(() => new Set(props.accordion ? keys.value.slice(0, 1) : keys.value))
watch(() => props.accordion, single => {
  if (single && keys.value.length > 1) keys.value = keys.value.slice(0, 1)
})
function toggle(item: MyCollapseItem) {
  if (item.disabled) return
  const next = props.accordion ? new Set<MyCollapseItem['key']>() : new Set(keys.value)
  if (opened.value.has(item.key)) next.delete(item.key)
  else next.add(item.key)
  keys.value = [...next]
}
function navigate(event: KeyboardEvent) {
  const buttons = Array.from(root.value!.querySelectorAll<HTMLButtonElement>(':scope > .my-collapse-item > button:enabled'))
  const index = buttons.indexOf(event.currentTarget as HTMLButtonElement)
  let target: number
  switch (event.key) {
    case 'ArrowUp': target = (index + buttons.length - 1) % buttons.length; break
    case 'ArrowDown': target = (index + 1) % buttons.length; break
    case 'Home': target = 0; break
    case 'End': target = buttons.length - 1; break
    default: return
  }
  event.preventDefault()
  buttons[target]?.focus()
}
</script>
