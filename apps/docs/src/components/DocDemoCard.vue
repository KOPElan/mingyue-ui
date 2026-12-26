<template>
  <section class="my-panel docs-demo-card">
    <div class="docs-demo-head">
      <div style="min-width: 0; flex: 1;">
        <h3 class="docs-demo-title">{{ title }}</h3>
        <p v-if="description" class="docs-demo-desc">{{ description }}</p>
      </div>
      <div style="display: inline-flex; align-items: center; gap: 0.5rem; flex-shrink: 0;">
        <div v-if="hasBoth" class="my-segmented" data-size="sm" role="tablist">
          <button
            type="button"
            class="my-tab"
            :data-active="tab === 'vue' ? 'true' : 'false'"
            @click="tab = 'vue'"
          >
            Vue
          </button>
          <button
            type="button"
            class="my-tab"
            :data-active="tab === 'html' ? 'true' : 'false'"
            @click="tab = 'html'"
          >
            HTML
          </button>
        </div>
        <MyButton v-if="activeCode" variant="secondary" size="sm" @click="copyCode">
          <Check v-if="copied" :size="13" />
          <Copy v-else :size="13" />
          <span>{{ copied ? '已复制' : '复制' }}</span>
        </MyButton>
      </div>
    </div>

    <div class="docs-demo-stage">
      <slot />
    </div>

    <div v-if="activeCode" class="docs-demo-code keep-light-text">
      <pre class="docs-code-pre"><code>{{ activeCode }}</code></pre>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Check, Copy } from 'lucide-vue-next'
import { computed, ref, watch } from 'vue'
import { MyButton, useToast } from '@mingyue-ui/vue'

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
const tab = ref<'vue' | 'html'>('vue')
const copied = ref(false)

const hasBoth = computed(() => Boolean(props.vueCode && props.htmlCode))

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
    toast.success('示例代码已复制')
    setTimeout(() => {
      copied.value = false
    }, 1500)
  } catch {
    toast.error('无法访问剪贴板，请手动复制')
  }
}
</script>
