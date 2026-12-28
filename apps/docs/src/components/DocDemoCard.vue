<template>
  <section class="my-stage">
    <div class="my-stage-head demo-bar">
      <h3 class="my-section-title" style="font-size: 1rem; margin: 0;">{{ title }}</h3>
      <p v-if="description" style="order: 3; flex-basis: 100%; margin: 0; color: var(--doc-muted); font-size: 14px;">{{ description }}</p>
      <DevicePicker v-model="size" />
    </div>

    <div class="my-stage-canvas" :style="{ maxWidth: size }">
      <slot />
    </div>

    <MyCodeBlock
      v-if="activeCode"
      :code="activeCode"
      :language="tab === 'html' ? 'html' : 'vue'"
      style="border-radius: 0; border-width: 1px 0 0 0;"
      @copy="() => toast.success('示例代码已复制')"
    >
      <template v-if="hasBoth" #actions>
        <button
          type="button"
          class="my-btn"
          :data-variant="tab === 'vue' ? 'soft' : 'ghost'"
          data-size="xs"
          @click="tab = 'vue'"
        >
          Vue
        </button>
        <button
          type="button"
          class="my-btn"
          :data-variant="tab === 'html' ? 'soft' : 'ghost'"
          data-size="xs"
          @click="tab = 'html'"
        >
          HTML
        </button>
      </template>
    </MyCodeBlock>
  </section>
</template>

<script setup lang="ts">
import DevicePicker from './DevicePicker.vue'
import { computed, ref, watch } from 'vue'
import { MyCodeBlock, useToast } from '@mingyue-ui/vue'
import { useDocMode } from '../composables/useDocMode'

const props = withDefaults(
  defineProps<{
    title: string
    description?: string
    vueCode?: string
    htmlCode?: string
  }>(),
  {
    description: '',
    vueCode: '',
    htmlCode: '',
  },
)

const size = ref('100%')
const toast = useToast()
const { codeMode } = useDocMode()

function pickPreferredTab(): 'vue' | 'html' {
  if (codeMode.value === 'html' && props.htmlCode) return 'html'
  if (codeMode.value === 'vue' && props.vueCode) return 'vue'
  return props.vueCode ? 'vue' : 'html'
}

const tab = ref<'vue' | 'html'>(pickPreferredTab())
const hasBoth = computed(() => Boolean(props.vueCode && props.htmlCode))

watch(
  () => [props.vueCode, props.htmlCode, codeMode.value],
  () => {
    tab.value = pickPreferredTab()
  },
)

const activeCode = computed(() => (tab.value === 'html' ? props.htmlCode : props.vueCode))
</script>
