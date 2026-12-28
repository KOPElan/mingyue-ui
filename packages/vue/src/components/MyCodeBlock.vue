<template>
  <div class="my-code-block keep-light-text">
    <div v-if="showHeader && (title || language || copyable || $slots.actions)" class="my-code-block-head">
      <div style="display: inline-flex; align-items: center; gap: 0.5rem; min-width: 0;">
        <span
          v-if="title"
          style="font-weight: 500; color: #e4e4e7; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;"
        >
          {{ title }}
        </span>
        <span
          v-if="language"
          style="font-family: var(--my-font-mono); font-size: 0.6875rem; padding: 0.1rem 0.4rem; border-radius: 0.375rem; background: rgba(255,255,255,0.08); color: #cbd5e1;"
        >
          {{ language }}
        </span>
      </div>

      <div style="display: inline-flex; align-items: center; gap: 0.375rem; flex-shrink: 0;">
        <slot name="actions" />
        <button
          v-if="copyable"
          type="button"
          class="my-btn"
          data-variant="ghost"
          data-size="xs"
          style="color: #e4e4e7;"
          @click="handleCopy"
        >
          {{ copied ? copiedLabel : copyLabel }}
        </button>
      </div>
    </div>

    <pre
      class="my-code-block-pre"
      :style="maxHeight ? { maxHeight, overflowY: 'auto' } : undefined"
    ><code>{{ code }}</code></pre>
  </div>
</template>

<script setup lang="ts">
import { useLocaleText } from '../composables/locale'
import { onBeforeUnmount, ref } from 'vue'

const props = withDefaults(
  defineProps<{
    code: string
    language?: string
    title?: string
    copyable?: boolean
    showHeader?: boolean
    copyLabel?: string
    copiedLabel?: string
    maxHeight?: string
  }>(),
  {
    language: '',
    title: '',
    copyable: true,
    showHeader: true,
    maxHeight: '',
  },
)
const copyLabel = useLocaleText(() => props.copyLabel, 'copy')
const copiedLabel = useLocaleText(() => props.copiedLabel, 'copied')

const emit = defineEmits<{
  copy: [code: string]
}>()

const copied = ref(false)
let resetTimer: ReturnType<typeof setTimeout> | null = null

async function handleCopy() {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(props.code)
    }
  } catch {
    // Emit copy event even if clipboard API is unavailable in headless environments
  }
  copied.value = true
  emit('copy', props.code)
  if (resetTimer) clearTimeout(resetTimer)
  resetTimer = setTimeout(() => {
    copied.value = false
  }, 1500)
}

onBeforeUnmount(() => {
  if (resetTimer) clearTimeout(resetTimer)
})
</script>
