<template>
  <nav
    class="my-nav-list"
    :aria-label="ariaLabel"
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
      <div v-if="group.label" class="my-nav-group-label">
        {{ group.label }}
      </div>
      <div v-for="item in group.items" :key="item.id" class="my-nav-row">
        <button
          type="button"
          class="my-nav-item"
          :data-active="item.id === modelValue ? 'true' : 'false'"
          :data-accent="accent ? 'true' : undefined"
          :aria-current="item.id === modelValue ? 'page' : undefined"
          :aria-label="compact ? item.label : undefined"
          :disabled="item.disabled"
          @mouseenter="emit('item-enter', $event, item)"
          @focus="emit('item-enter', $event, item)"
          @mouseleave="emit('item-leave', $event, item)"
          @blur="emit('item-leave', $event, item)"
          @click="onSelect(item)"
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
        </button>
        <div v-if="$slots['item-action']" class="my-nav-actions">
          <slot name="item-action" :item="item" :active="item.id === modelValue" />
        </div>
      </div>
    </div>

    <div v-if="$slots.footer" class="my-nav-list-footer">
      <slot name="footer" />
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { MyBadgeTone } from './MyBadge.vue'

export interface MyNavListItem {
  id: string
  label: string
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
    horizontal?: boolean
    ariaLabel?: string
  }>(),
  {
    modelValue: '',
    groups: () => [],
    items: () => [],
    accent: true,
    ariaLabel: '侧边导航',
  },
)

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

function onSelect(item: MyNavListItem) {
  if (item.disabled) return
  emit('update:modelValue', item.id)
  emit('select', item)
}
</script>
