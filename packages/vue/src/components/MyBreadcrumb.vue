<template>
  <nav
    :class="capsule ? 'my-capsule' : undefined"
    :aria-label="ariaLabel"
    style="display: inline-flex; align-items: center; gap: 0.25rem; max-width: 100%; min-width: 0;"
  >
    <slot name="prefix" />

    <div class="my-breadcrumb no-scrollbar">
      <template v-for="(item, index) in items" :key="item.value ?? `${item.label}-${index}`">
        <span v-if="index > 0" class="my-breadcrumb-sep" aria-hidden="true">{{ separator }}</span>
        <button
          type="button"
          class="my-breadcrumb-item"
          :data-current="index === items.length - 1 ? 'true' : undefined"
          :aria-current="index === items.length - 1 ? 'page' : undefined"
          :disabled="item.disabled"
          @click="onSelect(item, index)"
        >
          <slot name="item" :item="item" :index="index" :is-last="index === items.length - 1">
            {{ item.label }}
          </slot>
        </button>
      </template>
    </div>

    <slot name="suffix" />
  </nav>
</template>

<script setup lang="ts">
import { useLocaleText } from '../composables/locale'
export interface MyBreadcrumbItem {
  label: string
  value?: string
  disabled?: boolean
}

const props = withDefaults(
  defineProps<{
    items: MyBreadcrumbItem[]
    capsule?: boolean
    separator?: string
    ariaLabel?: string
  }>(),
  {
    capsule: false,
    separator: '/',
  },
)
const ariaLabel = useLocaleText(() => props.ariaLabel, 'breadcrumb', 'Breadcrumb')

const emit = defineEmits<{
  select: [item: MyBreadcrumbItem, index: number]
}>()

function onSelect(item: MyBreadcrumbItem, index: number) {
  if (item.disabled) return
  emit('select', item, index)
}
</script>
