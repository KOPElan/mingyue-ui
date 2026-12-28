<template>
  <nav
    class="my-nav-list"
    :aria-label="ariaLabel"
    :data-variant="variant"
    :data-collapsible="collapsible || undefined"
    :data-compact="compact || undefined"
    :data-horizontal="horizontal || undefined"
  >
    <div v-if="$slots.header" class="my-nav-list-header">
      <slot name="header" />
    </div>

    <div
      v-for="(group, gIdx) in resolvedGroups"
      :key="group.id || group.label || `g-${gIdx}`"
      class="my-nav-list-group"
    >
      <button v-if="collapsible && group.label" type="button" class="my-nav-toggle"
        :aria-expanded="isExpanded(group)" :data-active="group.items.some(item => item.id === modelValue)"
        @click="toggle(group)">
        <slot name="group-icon" :group="group" />
        <span>{{ group.label }}</span>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="m9 5 7 7-7 7" />
        </svg>
      </button>
      <div v-else-if="group.label" class="my-nav-group-label">
        {{ group.label }}
      </div>
      <div v-for="item in isExpanded(group) ? group.items : []" :key="item.id" class="my-nav-row">
        <component
          :is="item.href && !item.disabled ? 'a' : 'button'"
          :href="item.disabled ? undefined : item.href"
          :type="item.href ? undefined : 'button'"
          class="my-nav-item"
          :data-active="item.id === modelValue ? 'true' : 'false'"
          :data-accent="accent ? 'true' : undefined"
          :aria-current="item.id === modelValue ? 'page' : undefined"
          :aria-label="compact ? item.label : undefined"
          :disabled="item.disabled"
          @mouseenter="onEnter($event, item)"
          @focus="onEnter($event, item)"
          @mouseleave="onLeave($event, item)"
          @blur="onLeave($event, item)"
          @click="onSelect(item, $event)"
        >
          <slot name="item-icon" :item="item" :active="item.id === modelValue" />
          <span class="my-nav-copy">
            <span class="my-nav-title">{{ item.label }}</span>
            <span v-if="item.subtitle" class="my-nav-subtitle" :title="item.subtitle">{{ item.subtitle }}</span>
          </span>
          <slot name="item-extra" :item="item" :active="item.id === modelValue">
            <span v-if="item.meta" class="my-nav-meta">{{ item.meta }}</span>
            <span v-if="item.badge !== undefined" class="my-badge my-nav-badge" :data-tone="item.badgeTone || 'neutral'">
              {{ item.badge }}
            </span>
          </slot>
        </component>
        <div v-if="$slots['item-action']" class="my-nav-actions">
          <slot name="item-action" :item="item" :active="item.id === modelValue" />
        </div>
      </div>
    </div>

    <div v-if="$slots.footer" class="my-nav-list-footer">
      <slot name="footer" />
    </div>
    <MyTooltip
      v-if="hint && hintItem"
      :anchor="hint.anchor"
      :content="hintItem.label"
      :subtitle="hintItem.subtitle"
      :badge="hintItem.badge"
      :placement="tooltipPlacement ?? (horizontal ? 'top' : 'right')"
      :delay="hint.keyboard ? 0 : tooltipDelay"
      :offset="10"
    />
  </nav>
</template>

<script setup lang="ts">
import { useLocaleText } from '../composables/locale'
import { computed, reactive, shallowRef, watch } from 'vue'
import MyTooltip, { type MyTooltipPlacement } from './MyTooltip.vue'
import type { MyBadgeTone } from './MyBadge.vue'

export interface MyNavListItem {
  id: string
  label: string
  href?: string
  subtitle?: string
  meta?: string
  badge?: string | number
  badgeTone?: MyBadgeTone
  disabled?: boolean
}

export interface MyNavListGroup {
  id?: string
  label?: string
  items: MyNavListItem[]
}

const props = withDefaults(
  defineProps<{
    modelValue?: string
    groups?: MyNavListGroup[]
    items?: MyNavListItem[]
    accent?: boolean
    compact?: boolean
    tooltip?: boolean
    tooltipDelay?: number
    tooltipPlacement?: MyTooltipPlacement
    collapsible?: boolean
    variant?: 'soft' | 'solid' | 'outline'
    horizontal?: boolean
    ariaLabel?: string
  }>(),
  {
    modelValue: '',
    groups: () => [],
    items: () => [],
    accent: true,
    tooltip: true,
    tooltipDelay: 60,
  },
)
const ariaLabel = useLocaleText(() => props.ariaLabel, 'sidebar')

const emit = defineEmits<{
  'update:modelValue': [id: string]
  select: [item: MyNavListItem]
  'item-enter': [event: MouseEvent | FocusEvent, item: MyNavListItem]
  'item-leave': [event: MouseEvent | FocusEvent, item: MyNavListItem]
}>()

const resolvedGroups = computed<MyNavListGroup[]>(() => {
  if (props.groups && props.groups.length > 0) return props.groups
  if (props.items && props.items.length > 0) return [{ id: 'default', items: props.items }]
  return []
})

const expanded = reactive(new Set<string>())
const key = (group: MyNavListGroup) => group.id || group.label || ''
function isExpanded(group: MyNavListGroup) {
  return !props.collapsible || !group.label || expanded.has(key(group))
}
function toggle(group: MyNavListGroup) {
  if (isExpanded(group)) expanded.delete(key(group))
  else expanded.add(key(group))
}
watch(() => [props.modelValue, props.collapsible, resolvedGroups.value] as const, () => {
  if (!props.collapsible) return
  const active = resolvedGroups.value.find(group => group.items.some(item => item.id === props.modelValue))
  if (active) expanded.add(key(active))
}, { immediate: true })

const hint = shallowRef<{ id: string; anchor: HTMLElement; keyboard: boolean }>()
const hintItem = computed(() => {
  if (!props.compact || !props.tooltip || !hint.value) return
  for (const group of resolvedGroups.value) {
    if (!isExpanded(group)) continue
    const item = group.items.find(item => item.id === hint.value?.id)
    if (item && !item.disabled) return item
  }
})
watch(hintItem, item => { if (!item) hint.value = undefined })

function onEnter(event: MouseEvent | FocusEvent, item: MyNavListItem) {
  emit('item-enter', event, item)
  if (props.compact && props.tooltip && !item.disabled && event.currentTarget instanceof HTMLElement) {
    hint.value = { id: item.id, anchor: event.currentTarget, keyboard: event.type === 'focus' }
  }
}

function onLeave(event: MouseEvent | FocusEvent, item: MyNavListItem) {
  if (hint.value?.anchor === event.currentTarget) hint.value = undefined
  emit('item-leave', event, item)
}

function onSelect(item: MyNavListItem, event: MouseEvent) {
  hint.value = undefined
  if (item.href && (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) return
  if (item.disabled) return
  emit('update:modelValue', item.id)
  emit('select', item)
}
</script>
