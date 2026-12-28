<template>
  <div class="my-split-shell" :style="{ overflow }">
    <slot name="left" />
    <div class="my-split-main" :style="{ overflow: mainOverflow }" :inert="drawers > 0 || undefined">
      <slot />
    </div>
    <slot name="right" />
  </div>
</template>

<script setup lang="ts">
import { provide, ref, type CSSProperties } from 'vue'

defineOptions({ name: 'MySplitLayout' })
defineProps<{
  overflow?: CSSProperties['overflow']
  mainOverflow?: CSSProperties['overflow']
}>()

// Scope the drawer lock to this split, including nested workspaces.
const drawers = ref(0)
provide('mySplitDrawerCount', drawers)
</script>
