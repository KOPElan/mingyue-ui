<template>
  <section class="my-panel" style="padding: 1.125rem; display: flex; flex-direction: column; gap: 0.875rem;">
    <div style="display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 0.75rem;">
      <div style="min-width: 0; flex: 1;">
        <h3 style="margin: 0; font-size: 0.9375rem; font-weight: 600; color: var(--my-fg);">{{ title }}</h3>
        <p v-if="description" style="margin: 0.25rem 0 0; font-size: 0.8125rem; color: var(--my-fg-muted); line-height: 1.5;">
          {{ description }}
        </p>
      </div>
      <div style="display: flex; align-items: center; gap: 0.5rem; flex-shrink: 0;">
        <MySegmented
          v-if="hasHtml"
          v-model="tab"
          :options="tabOptions"
        />
        <MyButton variant="secondary" size="xs" @click="copyCode">
          {{ copied ? '已复制' : '复制代码' }}
        </MyButton>
      </div>
    </div>

    <div class="docs-preview-stage">
      <slot />
    </div>

    <div v-if="activeCode" class="keep-light-text">
      <pre class="docs-code-block"><code>{{ activeCode }}</code></pre>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { MyButton, MySegmented, useToast } from '@mingyue-ui/vue'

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
const tab = ref('vue')
const copied = ref(false)

const hasHtml = computed(() => Boolean(props.vueCode && props.htmlCode))
const tabOptions = [
  { value: 'vue', label: 'Vue' },
  { value: 'html', label: 'HTML' },
]

watch(
  () => [props.vueCode, props.htmlCode],
  () => {
    if (tab.value === 'html' && !props.htmlCode) tab.value = 'vue'
    if (tab.value === 'vue' && !props.vueCode && props.htmlCode) tab.value = 'html'
  },
  { immediate: true },
)

const activeCode = computed(() => (tab.value === 'html' ? props.htmlCode : props.vueCode))

async function copyCode() {
  if (!activeCode.value) return
  try {
    await navigator.clipboard.writeText(activeCode.value)
    copied.value = true
    toast.success('示例代码已复制到剪贴板')
    setTimeout(() => {
      copied.value = false
    }, 1500)
  } catch {
    toast.error('无法访问剪贴板，请手动选中复制')
  }
}
</script>
