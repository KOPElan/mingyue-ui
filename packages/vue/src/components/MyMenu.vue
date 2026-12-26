<template>
  <MyPopover
    :open="open"
    :placement="placement"
    @update:open="(val) => emit('update:open', val)"
  >
    <template #trigger="slotProps">
      <slot name="trigger" v-bind="slotProps" />
    </template>
    <div class="my-menu" role="menu">
      <template v-for="item in items" :key="item.id">
        <div v-if="item.divider" class="my-menu-divider" role="separator" />
        <div v-else-if="item.sectionLabel" class="my-menu-label">{{ item.sectionLabel }}</div>
        <button
          v-else
          type="button"
          class="my-menu-item"
          role="menuitem"
          :data-tone="item.tone === 'danger' ? 'danger' : undefined"
          :disabled="item.disabled"
          @click="handleSelect(item)"
        >
          <span class="my-menu-item-main">{{ item.label }}</span>
          <kbd v-if="item.shortcut" class="my-kbd">{{ item.shortcut }}</kbd>
        </button>
      </template>
    </div>
  </MyPopover>
</template>

<script setup lang="ts">
import MyPopover, { type MyPopoverPlacement } from './MyPopover.vue'

export interface MyMenuItem {
  id: string
  label?: string
  shortcut?: string
  tone?: 'default' | 'danger'
  disabled?: boolean
  divider?: boolean
  sectionLabel?: string
}

withDefaults(
  defineProps<{
    open: boolean
    items: MyMenuItem[]
    placement?: MyPopoverPlacement
  }>(),
  {
    placement: 'bottom-start',
  },
)

const emit = defineEmits<{
  'update:open': [value: boolean]
  select: [item: MyMenuItem]
}>()

function handleSelect(item: MyMenuItem) {
  if (item.disabled) return
  emit('select', item)
  emit('update:open', false)
}
</script>
