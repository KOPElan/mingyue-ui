<template>
  <div class="my-avatar-group">
    <template v-if="items.length > 0">
      <MyAvatar
        v-for="(item, idx) in visibleItems"
        :key="item.id ?? `${item.name ?? 'avatar'}-${idx}`"
        :src="item.src"
        :name="item.name"
        :tone="item.tone"
        :status="item.status"
        :size="size"
        :shape="shape"
      />
      <MyAvatar
        v-if="overflowCount > 0"
        :size="size"
        :shape="shape"
        tone="slate"
        :name="`还有 ${overflowCount} 人`"
      >
        +{{ overflowCount }}
      </MyAvatar>
    </template>
    <slot v-else />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import MyAvatar, { type MyAvatarSize, type MyAvatarStatus, type MyAvatarTone } from './MyAvatar.vue'

export interface MyAvatarGroupItem {
  id?: string | number
  name?: string
  src?: string
  tone?: MyAvatarTone
  status?: MyAvatarStatus
}

const props = withDefaults(
  defineProps<{
    items?: MyAvatarGroupItem[]
    max?: number
    size?: MyAvatarSize
    shape?: 'circle' | 'squircle'
  }>(),
  {
    items: () => [],
    max: 0,
    size: 'sm',
    shape: 'circle',
  },
)

const visibleItems = computed(() => {
  if (props.max > 0 && props.items.length > props.max) {
    return props.items.slice(0, props.max)
  }
  return props.items
})

const overflowCount = computed(() => {
  if (props.max > 0 && props.items.length > props.max) {
    return props.items.length - props.max
  }
  return 0
})
</script>
