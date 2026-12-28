<template>
  <div class="my-password">
    <MyInputGroup :invalid="invalid">
      <input ref="input" v-bind="$attrs" v-model="value" class="my-input" :type="shown ? 'text' : 'password'"
        :disabled="disabled" :autocomplete="autocomplete" :aria-invalid="invalid || undefined" />
      <template #suffix>
        <MyButton size="sm" variant="ghost" :disabled="disabled"
          @mousedown.prevent @click="revealed = !revealed">{{ shown ? hideLabel : showLabel }}</MyButton>
      </template>
    </MyInputGroup>
    <meter v-if="strength != null" min="0" max="100" low="40" high="75" optimum="100"
      :value="strength" :aria-label="strengthLabel" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useLocaleText } from '../composables/locale'
import MyButton from './MyButton.vue'
import MyInputGroup from './MyInputGroup.vue'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{
  disabled?: boolean
  invalid?: boolean
  strength?: number
  autocomplete?: string
  showLabel?: string
  hideLabel?: string
  strengthLabel?: string
}>(), {
  autocomplete: 'current-password',
})
const showLabel = useLocaleText(() => props.showLabel, 'show')
const hideLabel = useLocaleText(() => props.hideLabel, 'hide')
const strengthLabel = useLocaleText(() => props.strengthLabel, 'strength')
const value = defineModel<string>({ required: true })
const input = ref<HTMLInputElement | null>(null)
const revealed = ref(false)
const shown = computed(() => revealed.value && !props.disabled)
watch(() => props.disabled, () => { revealed.value = false })
defineExpose({ focus: () => input.value?.focus(), blur: () => input.value?.blur() })
</script>
