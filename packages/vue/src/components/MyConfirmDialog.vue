<template>
  <MyModal
    :key="isControlled ? 0 : confirmApi.state.requestId"
    :open="effectiveOpen"
    :close-label="closeLabel"
    :close-disabled="loading"
    :z-index="zIndex"
    :title="effectiveTitle"
    :width="effectiveWidth"
    @update:open="handleOpenChange"
  >
    <slot>
      <p
        v-if="effectiveMessage"
        style="margin: 0; white-space: pre-wrap; font-size: 0.875rem; line-height: 1.6; color: var(--my-fg-muted);"
      >
        {{ effectiveMessage }}
      </p>
    </slot>
    <form v-if="!isControlled && confirmApi.state.input !== null" @submit.prevent="onConfirm">
      <input
        v-model="confirmApi.state.input"
        class="my-input"
        data-my-autofocus
        data-my-select
        :disabled="loading"
        :aria-label="effectiveTitle"
        :placeholder="confirmApi.state.placeholder"
        autocomplete="off"
      />
    </form>

    <template #footer>
      <MyButton data-my-autofocus variant="ghost" size="sm" :disabled="loading" @click="onCancel">
        {{ effectiveCancelText }}
      </MyButton>
      <MyButton
        :variant="effectiveTone === 'danger' ? 'danger-solid' : 'primary'"
        size="sm"
        :loading="loading"
        @click="onConfirm"
      >
        {{ effectiveConfirmText }}
      </MyButton>
    </template>
  </MyModal>
</template>

<script setup lang="ts">
import { useLocaleText } from '../composables/locale'
import { computed, onBeforeUnmount } from 'vue'
import { useConfirm, type MyConfirmTone } from '../composables/useConfirm'
import MyButton from './MyButton.vue'
import MyModal from './MyModal.vue'

const props = withDefaults(
  defineProps<{
    open?: boolean
    title?: string
    message?: string
    confirmText?: string
    cancelText?: string
    tone?: MyConfirmTone
    width?: string
    closeLabel?: string
    zIndex?: number
    loading?: boolean
  }>(),
  {
    open: undefined,
    title: '',
    message: '',
    tone: 'primary',
    width: '420px',
    loading: false,
  },
)
const confirmText = useLocaleText(() => props.confirmText, 'confirm')
const cancelText = useLocaleText(() => props.cancelText, 'cancel')

const emit = defineEmits<{
  'update:open': [value: boolean]
  confirm: []
  cancel: []
}>()

const confirmApi = useConfirm()
const isControlled = computed(() => props.open !== undefined)

const effectiveOpen = computed(() => (isControlled.value ? Boolean(props.open) : confirmApi.state.open))
const effectiveTitle = computed(() => (isControlled.value ? props.title : confirmApi.state.title))
const effectiveMessage = computed(() => (isControlled.value ? props.message : confirmApi.state.message))
const effectiveConfirmText = computed(() => (isControlled.value ? confirmText.value : confirmApi.state.confirmText))
const effectiveCancelText = computed(() => (isControlled.value ? cancelText.value : confirmApi.state.cancelText))
const effectiveTone = computed(() => (isControlled.value ? props.tone : confirmApi.state.tone))
const effectiveWidth = computed(() => (isControlled.value ? props.width : confirmApi.state.width))

function handleOpenChange(val: boolean) {
  if (!val) {
    onCancel()
  } else if (isControlled.value) {
    emit('update:open', true)
  }
}

function onCancel() {
  if (isControlled.value) {
    emit('cancel')
    emit('update:open', false)
  } else {
    confirmApi.resolve(false)
  }
}

function onConfirm() {
  if (props.loading) return
  if (isControlled.value) {
    emit('confirm')
  } else {
    confirmApi.resolve(true)
  }
}

onBeforeUnmount(() => {
  if (!isControlled.value) confirmApi.resolve(false)
})
</script>
