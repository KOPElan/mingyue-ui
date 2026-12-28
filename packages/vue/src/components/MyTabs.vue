<template>
  <div class="my-tabs">
    <div ref="strip" role="tablist" :aria-label="label" class="my-tab-strip">
      <button v-for="(item, i) in items" :id="uid + '-tab-' + i" :key="item.id" class="my-tab-trigger"
        type="button" role="tab" :disabled="item.disabled" :aria-selected="item === active"
        :aria-controls="uid + '-panel-' + i" :tabindex="item === active ? 0 : -1"
        @click="value = item.id" @keydown="move($event, item)">
        <slot name="label" :item="item">{{ item.label }}</slot>
      </button>
    </div>
    <div v-for="(item, i) in items" :id="uid + '-panel-' + i" :key="item.id"
      role="tabpanel" :aria-labelledby="uid + '-tab-' + i" :hidden="item !== active" tabindex="0">
      <slot :item="item" :active="item === active" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, useId, watchPostEffect } from 'vue'
import { useLocaleText } from '../composables/locale'

export interface MyTabItem { id: string; label: string; disabled?: boolean }
const props = defineProps<{ items: MyTabItem[]; label?: string }>()
const label = useLocaleText(() => props.label, 'tabs')
const value = defineModel<string>()
const uid = useId()
const strip = ref<HTMLElement | null>(null)
const enabled = computed(() => props.items.filter(item => !item.disabled))
const active = computed(() => enabled.value.find(item => item.id === value.value) ?? enabled.value[0])

// Scroll only the strip, so changing a tab never shifts the surrounding page.
watchPostEffect(() => {
  const el = strip.value
  if (!el || !active.value) return
  const tab = el.children[props.items.indexOf(active.value)]
  if (!tab) return
  const { left, right } = tab.getBoundingClientRect()
  const box = el.getBoundingClientRect()
  el.scrollLeft += Math.min(0, left - box.left) + Math.max(0, right - box.right)
})
function move(event: KeyboardEvent, item: MyTabItem) {
  const list = enabled.value
  const i = list.indexOf(item)
  const indices: Record<string, number> = {
    Home: 0, End: list.length - 1,
    ArrowLeft: (i + list.length - 1) % list.length, ArrowRight: (i + 1) % list.length,
  }
  const target = list[indices[event.key]]
  if (!target) return
  event.preventDefault()
  value.value = target.id
  const tab = strip.value?.children[props.items.indexOf(target)] as HTMLElement | undefined
  tab?.focus({ preventScroll: true })
}
</script>
