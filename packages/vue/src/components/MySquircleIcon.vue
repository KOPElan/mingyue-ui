<template>
  <span
    v-if="bare"
    class="my-bare-icon"
    :data-tone="tone"
    :style="{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }"
  >
    <img
      v-if="src"
      :src="src"
      :alt="alt"
      :style="{ width: `${iconPx}px`, height: `${iconPx}px`, objectFit: 'contain' }"
    />
    <slot v-else />
  </span>

  <span
    v-else
    class="my-icon-tile"
    :data-surface="surface === 'default' ? undefined : surface"
    :style="{
      width: `${boxPx}px`,
      height: `${boxPx}px`,
      flexShrink: 0,
      background: background || undefined,
      overflow: 'hidden',
    }"
  >
    <img
      v-if="src"
      :src="src"
      :alt="alt"
      :style="{ width: '68%', height: '68%', objectFit: 'contain' }"
    />
    <slot v-else />
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

export type MyIconSurface =
  | 'default'
  | 'white'
  | 'silver'
  | 'blue'
  | 'navy'
  | 'cyan'
  | 'violet'
  | 'emerald'
  | 'amber'
  | 'rose'
  | 'slate'
  | 'obsidian'

export type MyIconTone =
  | 'sky'
  | 'indigo'
  | 'cyan'
  | 'teal'
  | 'violet'
  | 'emerald'
  | 'amber'
  | 'rose'
  | 'slate'

export type MyIconSize = 'xs' | 'sm' | 'md' | 'lg' | 'dock'

const props = withDefaults(
  defineProps<{
    surface?: MyIconSurface
    tone?: MyIconTone
    size?: MyIconSize
    bare?: boolean
    src?: string
    alt?: string
    background?: string
  }>(),
  {
    surface: 'default',
    tone: 'sky',
    size: 'md',
    bare: false,
    src: '',
    alt: '',
    background: '',
  },
)

const boxPx = computed(() => {
  switch (props.size) {
    case 'xs':
      return 24
    case 'sm':
      return 32
    case 'lg':
      return 52
    case 'dock':
      return 42
    default:
      return 40
  }
})

const iconPx = computed(() => Math.round(boxPx.value * 0.56))
</script>
