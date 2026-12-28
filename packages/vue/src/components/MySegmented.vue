<template>
  <div
    ref="root"
    :data-responsive="responsive || undefined"
    :data-compact="compact || undefined"
    v-my-glass="variant === 'glass'"
    :class="['my-segmented', variant === 'glass' && 'my-glass']"
    :data-size="size === 'sm' ? 'sm' : undefined"
    :data-icon-only="iconOnly || undefined"
    role="tablist"
    @keydown="navigate"
  >
    <button
      v-for="(opt, index) in options"
      :key="opt.value"
      type="button"
      class="my-tab"
      role="tab"
      :tabindex="index === selectedIndex ? 0 : -1"
      :aria-label="opt.ariaLabel || (iconOnly ? opt.label : undefined)"
      :title="iconOnly ? opt.label : undefined"
      :data-active="opt.value === modelValue ? 'true' : 'false'"
      :aria-selected="opt.value === modelValue ? 'true' : 'false'"
      @click="$emit('update:modelValue', opt.value)"
    >
      <span v-if="responsive && !iconOnly && $slots['item-icon']" class="my-tab-icon" aria-hidden="true">
        <slot name="item-icon" :option="opt" :active="opt.value === modelValue" />
      </span>
      <slot v-else name="item-icon" :option="opt" :active="opt.value === modelValue" />
      <span v-if="!iconOnly">{{ opt.label }}</span>
      <span v-if="opt.count !== undefined" style="opacity: 0.78; font-variant-numeric: tabular-nums;">
        ({{ opt.count }})
      </span>
      <span v-else-if="opt.badge !== undefined" class="my-badge" style="padding: 0.1rem 0.4rem;">
        {{ opt.badge }}
      </span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watchPostEffect } from 'vue'
import { vMyGlass } from '../directives/vMyGlass'

export type MySegmentedVariant = 'capsule' | 'glass'
export type MySegmentedSize = 'sm' | 'md'

export interface MySegmentedOption {
  value: string
  label: string
  ariaLabel?: string
  badge?: string | number
  count?: string | number
}

const props = withDefaults(
  defineProps<{
    responsive?: boolean
    iconOnly?: boolean
    modelValue: string
    options: MySegmentedOption[]
    variant?: MySegmentedVariant
    size?: MySegmentedSize
  }>(),
  {
    variant: 'capsule',
    size: 'md',
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const root = ref<HTMLElement>()
const compact = ref(false)

// Watch the available space, not the pill itself. Hiding icons changes the pill's intrinsic width.
watchPostEffect((onCleanup) => {
  const parent = root.value?.parentElement
  if (!props.responsive || props.iconOnly || !parent || typeof ResizeObserver === 'undefined') return
  const observer = new ResizeObserver(([entry]) => {
    if (entry) compact.value = entry.contentRect.width < 384
  })
  observer.observe(parent)
  onCleanup(() => {
    observer.disconnect()
    compact.value = false
  })
})

const selectedIndex = computed(() => Math.max(0, props.options.findIndex(opt => opt.value === props.modelValue)))

function navigate(event: KeyboardEvent) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return
  const tabs = Array.from((event.currentTarget as HTMLElement).querySelectorAll<HTMLButtonElement>(':scope > [role="tab"]'))
  const index = tabs.indexOf(event.target as HTMLButtonElement)
  if (index < 0) return
  let next: number
  switch (event.key) {
    case 'ArrowRight': next = (index + 1) % tabs.length; break
    case 'ArrowLeft': next = (index + tabs.length - 1) % tabs.length; break
    case 'Home': next = 0; break
    case 'End': next = tabs.length - 1; break
    default: return
  }
  event.preventDefault()
  tabs[next]?.focus()
  const option = props.options[next]
  if (option && next !== index) emit('update:modelValue', option.value)
}
</script>
