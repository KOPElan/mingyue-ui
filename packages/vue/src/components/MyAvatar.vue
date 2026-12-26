<template>
  <span
    class="my-avatar"
    :data-shape="shape === 'squircle' ? 'squircle' : undefined"
    :data-tone="tone"
    :style="{
      width: `${sizePx}px`,
      height: `${sizePx}px`,
      fontSize: `${fontPx}px`,
    }"
    :title="name || alt || undefined"
  >
    <img
      v-if="src && !imgFailed"
      :src="src"
      :alt="alt || name"
      @error="imgFailed = true"
    />
    <slot v-else>{{ initials }}</slot>

    <span
      v-if="status"
      class="my-avatar-dot"
      :data-status="status"
      :aria-label="status"
    />
  </span>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'

export type MyAvatarSize = 'xs' | 'sm' | 'md' | 'lg'
export type MyAvatarTone = 'accent' | 'blue' | 'violet' | 'emerald' | 'amber' | 'rose' | 'slate'
export type MyAvatarStatus = 'online' | 'busy' | 'offline' | ''

const props = withDefaults(
  defineProps<{
    src?: string
    name?: string
    alt?: string
    size?: MyAvatarSize
    shape?: 'circle' | 'squircle'
    tone?: MyAvatarTone
    status?: MyAvatarStatus
  }>(),
  {
    src: '',
    name: '',
    alt: '',
    size: 'md',
    shape: 'circle',
    tone: undefined,
    status: '',
  },
)

const imgFailed = ref(false)
watch(
  () => props.src,
  () => {
    imgFailed.value = false
  },
)

const sizePx = computed(() => {
  switch (props.size) {
    case 'xs':
      return 24
    case 'sm':
      return 28
    case 'lg':
      return 44
    default:
      return 34
  }
})

const fontPx = computed(() => {
  switch (props.size) {
    case 'xs':
      return 10
    case 'sm':
      return 11
    case 'lg':
      return 16
    default:
      return 13
  }
})

const initials = computed(() => {
  const clean = props.name.trim()
  if (!clean) return '?'
  const parts = clean.split(/\s+/).filter(Boolean)
  if (parts.length >= 2) {
    return `${parts[0]![0] ?? ''}${parts[1]![0] ?? ''}`.toUpperCase()
  }
  return clean.slice(0, /[\u4e00-\u9fa5]/.test(clean) ? 1 : 2).toUpperCase()
})
</script>
