<template>
  <nav class="my-nav-list" :aria-label="ariaLabel">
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
      <button
        v-for="item in group.items"
        :key="item.id"
        type="button"
        class="my-nav-item"
        :data-active="item.id === modelValue ? 'true' : 'false'"
        :data-accent="accent ? 'true' : undefined"
        :aria-current="item.id === modelValue ? 'page' : undefined"
        :disabled="item.disabled"
        style="justify-content: space-between; padding: 0.4375rem 0.625rem;"
        @click="onSelect(item)"
      >
        <span style="display: inline-flex; align-items: center; gap: 0.5rem; min-width: 0; flex: 1;">
          <slot name="item-icon" :item="item" :active="item.id === modelValue" />
          <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
            {{ item.label }}
          </span>
        </span>
        <slot name="item-extra" :item="item" :active="item.id === modelValue">
          <span
            v-if="item.badge !== undefined"
            class="my-badge"
            :data-tone="item.badgeTone || 'neutral'"
            style="font-size: 0.625rem; padding: 0.1rem 0.35rem; flex-shrink: 0;"
          >
            {{ item.badge }}
          </span>
        </slot>
      </button>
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
