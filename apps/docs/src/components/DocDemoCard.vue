<template>
  <MyPreview content-density="default" :title="title" :description="description" :max-width="size">
    <template #icon><MySquircleIcon surface="blue" size="sm"><Play :size="14" fill="currentColor" /></MySquircleIcon></template>
    <template #actions><DevicePicker v-model="size" /></template>
    <slot />
    <template v-if="activeCode" #extra>
      <MyCodeBlock :code="activeCode" :language="tab === 'html' ? 'html' : 'vue'" @copy="toast.success('示例代码已复制')">
        <template v-if="hasBoth" #actions>
          <MyButton v-for="mode in modes" :key="mode" :variant="tab === mode ? 'soft' : 'ghost'" size="xs"
            @click="tab = mode">{{ mode === 'vue' ? 'Vue' : 'HTML' }}</MyButton>
        </template>
      </MyCodeBlock>
    </template>
  </MyPreview>
</template>
<script setup lang="ts">
import DevicePicker from './DevicePicker.vue'
import { computed, ref, watch } from 'vue'
import { Play } from 'lucide-vue-next'
import { MyButton, MySquircleIcon, MyPreview, MyCodeBlock, useToast } from '@mingyue-ui/vue'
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

const modes = ['vue', 'html'] as const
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
