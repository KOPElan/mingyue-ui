<template>
  <MyModal
    :open="effectiveOpen"
    :title="effectiveTitle"
    :width="effectiveWidth"
    :close-on-backdrop="!loading"
    :close-on-esc="!loading"
    @update:open="handleOpenChange"
  >
    <slot>
      <p
        v-if="effectiveMessage"
        style="margin: 0; font-size: 0.875rem; line-height: 1.6; color: var(--my-fg-muted);"
      >
        {{ effectiveMessage }}
      </p>
    </slot>

    <template #footer>
      <MyButton variant="ghost" size="sm" :disabled="loading" @click="onCancel">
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
import { computed } from 'vue'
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
    loading?: boolean
  }>(),
  {
    open: undefined,
    title: '',
    message: '',
    confirmText: '确认',
    cancelText: '取消',
    tone: 'primary',
    width: '420px',
    loading: false,
  },
)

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
const effectiveConfirmText = computed(() => (isControlled.value ? props.confirmText : confirmApi.state.confirmText))
const effectiveCancelText = computed(() => (isControlled.value ? props.cancelText : confirmApi.state.cancelText))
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
  if (isControlled.value) {
    emit('confirm')
  } else {
    confirmApi.resolve(true)
  }
}
</script>
