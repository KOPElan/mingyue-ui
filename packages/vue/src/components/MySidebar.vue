<template>
  <div
    v-if="drawer && mobileOpen"
    class="my-sidebar-backdrop"
    aria-hidden="true"
    @click="closeDrawer"
  />
  <aside
    class="my-sidebar"
    :data-side="side"
    :data-collapsed="collapsed ? 'true' : 'false'"
    :data-drawer="drawer ? 'true' : 'false'"
    :data-open="drawer ? (mobileOpen ? 'true' : 'false') : (collapsed ? 'false' : 'true')"
    :style="{ '--my-sidebar-w': width }"
  >
    <slot />
  </aside>
</template>

<script setup lang="ts">
import { onBeforeUnmount, watch } from 'vue'

const props = withDefaults(
  defineProps<{
    side?: 'left' | 'right'
    collapsed?: boolean
    width?: string
    drawer?: boolean
    mobileOpen?: boolean
  }>(),
  {
    side: 'left',
    collapsed: false,
    width: '240px',
    drawer: false,
    mobileOpen: false,
  },
)

const emit = defineEmits<{
  'update:collapsed': [value: boolean]
  'update:mobileOpen': [value: boolean]
}>()

function closeDrawer() {
  emit('update:mobileOpen', false)
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.drawer && props.mobileOpen) {
    closeDrawer()
  }
}

watch(
  () => props.drawer && props.mobileOpen,
  (active) => {
    if (typeof document === 'undefined') return
    if (active) {
      document.addEventListener('keydown', onKeydown)
    } else {
      document.removeEventListener('keydown', onKeydown)
    }
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.removeEventListener('keydown', onKeydown)
  }
})
</script>
