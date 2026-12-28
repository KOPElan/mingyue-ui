<template>
  <div class="my-loading" :data-overlay="!!$slots.default || undefined">
    <div v-if="$slots.default" :inert="active || undefined" :aria-busy="active"><slot /></div>
    <Teleport to="body" :disabled="!fullscreen">
      <div v-if="active" :ref="fullscreen ? 'panel' : undefined" :key="String(fullscreen)" class="my-loading-status" :data-fullscreen="fullscreen || undefined"
        :role="fullscreen ? 'dialog' : 'status'" :aria-modal="fullscreen || undefined"
        :aria-label="fullscreen ? label : undefined" :tabindex="fullscreen ? -1 : undefined">
        <span class="my-spinner" data-size="lg" aria-hidden="true" />
        {{ label }}
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'
import { useLocaleText } from '../composables/locale'
import { useScrollLock } from '../composables/useScrollLock'
import { useModalFocus } from '../composables/useModalFocus'

const props = withDefaults(defineProps<{
  active?: boolean
  fullscreen?: boolean
  label?: string
}>(), { active: true })
const label = useLocaleText(() => props.label, 'loading')
const panel = useTemplateRef<HTMLElement>('panel')
useScrollLock(computed(() => props.active && props.fullscreen))
useModalFocus(panel, () => {})
</script>
