<template>
  <MyModal
    v-model:open="open"
    :title="title"
    :close-label="closeLabel"
    :z-index="zIndex"
    width="min(95vw, 90rem)"
    @keydown="navigate"
  >
    <template #header>
      <span class="my-preview-title">{{ title }}</span>
      <div v-if="count > 1" class="my-preview-nav">
        <MyButton variant="ghost" size="icon-sm" :aria-label="prevLabel" @click="emit('step', -1)">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="m15 6-6 6 6 6" />
          </svg>
        </MyButton>
        <span aria-live="polite">{{ index + 1 }} / {{ count }}</span>
        <MyButton variant="ghost" size="icon-sm" :aria-label="nextLabel" @click="emit('step', 1)">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="m9 6 6 6-6 6" />
          </svg>
        </MyButton>
      </div>
      <a v-if="showOriginal" :href="src" target="_blank" rel="noopener" class="my-accent-text" style="flex: none; font-size: 0.75rem">
        {{ originalLabel }}
      </a>
    </template>
    <img class="my-preview-image" :src="src" :alt="alt ?? title" @click="open = false" />
  </MyModal>
</template>

<script setup lang="ts">
import { useLocaleText } from '../composables/locale'
import MyButton from './MyButton.vue'
import MyModal from './MyModal.vue'

const open = defineModel<boolean>('open', { required: true })
const props = withDefaults(defineProps<{
  src: string
  title?: string
  alt?: string
  index?: number
  count?: number
  showOriginal?: boolean
  prevLabel?: string
  nextLabel?: string
  originalLabel?: string
  closeLabel?: string
  zIndex?: number
}>(), {
  index: 0, count: 1,
  zIndex: 120,
})
const title = useLocaleText(() => props.title, 'image', 'Image')
const prevLabel = useLocaleText(() => props.prevLabel, 'prevImage', 'Previous image')
const nextLabel = useLocaleText(() => props.nextLabel, 'nextImage', 'Next image')
const originalLabel = useLocaleText(() => props.originalLabel, 'original', 'Original')
const closeLabel = useLocaleText(() => props.closeLabel, 'close', 'Close')
const emit = defineEmits<{ step: [delta: -1 | 1] }>()

function navigate(event: KeyboardEvent) {
  if (props.count < 2 || event.isComposing || event.defaultPrevented) return
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
  event.preventDefault()
  emit('step', event.key === 'ArrowLeft' ? -1 : 1)
}
</script>
