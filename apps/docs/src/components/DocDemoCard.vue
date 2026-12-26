<template>
  <section class="my-stage">
    <div class="my-stage-head">
      <div style="min-width: 0; flex: 1;">
        <h3 class="my-section-title" style="font-size: 0.9375rem;">{{ title }}</h3>
        <p v-if="description" style="margin: 0.2rem 0 0; font-size: 0.8125rem; color: var(--my-fg-muted); line-height: 1.5;">
          {{ description }}
        </p>
      </div>
      <div v-if="hasBoth && !activeCode" class="my-segmented" data-size="sm">
        <button type="button" class="my-tab" :data-active="tab === 'vue' ? 'true' : 'false'" @click="tab = 'vue'">Vue</button>
        <button type="button" class="my-tab" :data-active="tab === 'html' ? 'true' : 'false'" @click="tab = 'html'">HTML</button>
      </div>
    </div>

    <div class="my-stage-canvas">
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
