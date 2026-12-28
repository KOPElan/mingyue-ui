<template>
  <template v-if="drawer">
    <slot v-if="!externalTrigger" name="trigger" :show="show" :open="open">
      <MyButton variant="soft" aria-haspopup="dialog" :aria-expanded="open" @click="show">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
        {{ triggerLabel }}
      </MyButton>
    </slot>
    <MyDrawer v-model:open="open" :title="title" :side="side" :width="width"
      :surface-opacity="surfaceOpacity" :close-label="closeLabel">
      <NavContent />
    </MyDrawer>
  </template>
  <NavContent v-else />
</template>

<script setup lang="ts">
import { useLocaleText } from '../composables/locale'
import { computed, h, useAttrs, watch } from 'vue'
import MyButton from './MyButton.vue'
import MyDrawer from './MyDrawer.vue'
import MyNavList, { type MyNavListGroup, type MyNavListItem } from './MyNavList.vue'
import { useBreakpoint, type Breakpoint } from '../composables/useBreakpoint'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{
  items?: MyNavListItem[]
  groups?: MyNavListGroup[]
  title?: string
  triggerLabel?: string
  closeLabel?: string
  drawerBelow?: Breakpoint
  mode?: 'auto' | 'drawer' | 'inline'
  externalTrigger?: boolean
  side?: 'left' | 'right'
  width?: string
  surfaceOpacity?: number
  collapsible?: boolean
  variant?: 'soft' | 'solid' | 'outline'
}>(), {
  drawerBelow: 'lg', mode: 'auto', side: 'left', width: '304px', surfaceOpacity: .93,
})
const title = useLocaleText(() => props.title, 'navigation')
const triggerLabel = useLocaleText(() => props.triggerLabel, 'openNav')
const closeLabel = useLocaleText(() => props.closeLabel, 'closeNav')
const selected = defineModel<string>({ default: '' })
const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ select: [item: MyNavListItem] }>()
const narrow = useBreakpoint(() => props.drawerBelow)
const drawer = computed(() => props.mode === 'auto' ? narrow.value : props.mode === 'drawer')
watch(drawer, active => { if (!active) open.value = false })
function show() { open.value = true }
function select(item: MyNavListItem) {
  selected.value = item.id
  if (drawer.value) open.value = false
  emit('select', item)
}

// Both presentations share the same selection, slots and native link behavior.
const attrs = useAttrs()
const slots = defineSlots<InstanceType<typeof MyNavList>['$slots'] & {
  trigger?: (props: { show: () => void; open: boolean }) => unknown
}>()
const NavContent = () => h(MyNavList, {
  ariaLabel: title.value, ...attrs,
  modelValue: selected.value, groups: props.groups, items: props.items,
  variant: props.variant, collapsible: props.collapsible, onSelect: select,
}, slots)
</script>
