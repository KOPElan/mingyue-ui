<template>
  <MyDrawer :open="open" side="bottom" :title="title" :aria-label="title || label" :show-close="false"
    :surface-opacity="surfaceOpacity" :close-on-backdrop="closeOnBackdrop" :close-on-esc="closeOnEsc"
    @update:open="cancel">
    <div class="my-action-sheet">
      <p v-if="description" class="my-action-description">{{ description }}</p>
      <button v-for="action in actions" :key="action.key" class="my-action-item" type="button"
        :disabled="action.disabled" :data-tone="action.danger ? 'danger' : undefined" @click="choose(action)">
        <slot name="icon" :action="action" />
        <span>
          <span>{{ action.label }}</span>
          <small v-if="action.description">{{ action.description }}</small>
        </span>
      </button>
    </div>
    <template #footer>
      <MyButton class="my-action-cancel" size="lg" @click="cancel">{{ cancelLabel }}</MyButton>
    </template>
  </MyDrawer>
</template>
<script setup lang="ts">
import { useLocaleText } from '../composables/locale'
import MyDrawer from './MyDrawer.vue'
import MyButton from './MyButton.vue'

export interface MySheetAction {
  key: string | number
  label: string
  description?: string
  danger?: boolean
  disabled?: boolean
}
const props = withDefaults(defineProps<{
  actions: MySheetAction[]
  title?: string
  description?: string
  label?: string
  cancelLabel?: string
  closeOnSelect?: boolean
  closeOnEsc?: boolean
  closeOnBackdrop?: boolean
  surfaceOpacity?: number
}>(), { surfaceOpacity: 0.95, closeOnSelect: true, closeOnEsc: true, closeOnBackdrop: true })
const label = useLocaleText(() => props.label, 'action')
const cancelLabel = useLocaleText(() => props.cancelLabel, 'cancel')
const open = defineModel<boolean>('open', { required: true })
const emit = defineEmits<{ select: [action: MySheetAction]; cancel: [] }>()
function choose(action: MySheetAction) {
  if (!open.value || action.disabled) return
  if (props.closeOnSelect) open.value = false
  emit('select', action)
}
function cancel() {
  if (!open.value) return
  open.value = false
  emit('cancel')
}
</script>
