<template>
  <div class="my-article">
    <MyPreview content-density="default" title="交互预览" :max-width="size" :image="theme === 'light' ? silk : moonlake">
      <template #icon><MySquircleIcon surface="blue" size="sm"><Play :size="14" fill="currentColor" /></MySquircleIcon></template>
      <template #actions>
        <DevicePicker v-model="size" />
        <MyButton size="icon-sm" title="全屏示例" aria-label="全屏示例" @click="full = true"><Maximize2 :size="16" /></MyButton>
        <MyButton size="icon-sm" title="重置预览" aria-label="重置预览" @click="reset"><RotateCw :size="16" /></MyButton>
      </template>
      <MyButton v-if="!open" variant="primary" @click="open = true">打开抽屉</MyButton>
      <MyDrawer :key="side" v-model:open="open" contained title="系统设置" close-label="关闭演示" :side="side"
        :width="width + 'px'" :height="height + 'px'" :surface-opacity="0.6">
        <MyNavList v-model="selected" :items="items" aria-label="系统设置">
          <template #item-icon="{ item }"><component :is="icons[item.id]" :size="18" /></template>
        </MyNavList>
      </MyDrawer>
      <template #footer>
        <MySegmented :model-value="side" :options="directions" aria-label="抽屉方向" @update:model-value="setSide" />
        <MyButton :aria-expanded="showCode" :aria-label="showCode ? '收起代码' : '查看代码'" @click="showCode = !showCode">
          <Code2 :size="17" /><span class="my-preview-label">{{ showCode ? '收起代码' : '查看代码' }}</span>
        </MyButton>
      </template>
      <template v-if="showCode" #extra><MyCodeBlock :code="exampleFor(60)" language="vue" /></template>
    </MyPreview>
    <h2>基础用法</h2>
    <p>使用 <code class="my-code">v-model:open</code> 控制显示和关闭。默认挂载到 body，按 Esc 或点击遮罩即可关闭。</p>
    <MyCodeBlock :code="exampleFor(alpha)" language="vue" />
    <h2>方向与尺寸</h2>
    <p>左右面板设置宽度，上下面板设置高度。全屏示例默认采用 90% 不透明度，适合文字密集的页面。上方壁纸预览采用 60%。</p>
    <div class="my-form-row">
      <label>抽屉方向
        <MySelect v-model="side">
          <option v-for="(label, key) in sides" :key="key" :value="key">{{ label }}</option>
        </MySelect>
      </label>
      <label v-if="vertical">高度 {{ height }}px<MyRange v-model="height" :min="180" :max="560" /></label>
      <label v-else>宽度 {{ width }}px<MyRange v-model="width" :min="220" :max="540" /></label>
      <label>不透明度 {{ alpha }}%<MyRange v-model="alpha" /></label>
      <MyButton variant="primary" @click="full = true">打开全屏示例</MyButton>
    </div>
    <MyDrawer v-model:open="full" :side="side" title="系统设置" :surface-opacity="alpha / 100"
      :width="width + 'px'" :height="height + 'px'" close-label="关闭设置">
      <MyNavList v-model="selected" :items="items" aria-label="系统设置">
        <template #item-icon="{ item }"><component :is="icons[item.id]" :size="18" /></template>
      </MyNavList>
      <template #footer>
        <MyButton @click="details = true">查看详情</MyButton>
        <MyButton variant="primary" @click="full = false">完成</MyButton>
      </template>
    </MyDrawer>
    <MyModal v-model:open="details" :title="items.find(i => i.id === selected)?.label" close-label="关闭详情">
      按 Esc 返回抽屉，再按一次返回文档。
    </MyModal>
    <h2>页眉与页脚</h2>
    <p>用 header 和 footer 插槽放置固定操作。中间内容独立滚动。若隐藏关闭按钮，请保留可见的退出操作。</p>
    <MyCodeBlock :code="codeMode === 'vue' ? meta.vueCode! : meta.htmlCode!" :language="codeMode">
      <template #actions>
        <MyButton size="xs" variant="ghost" @click="setCodeMode(codeMode === 'vue' ? 'html' : 'vue')">切换为 {{ codeMode === 'vue' ? 'HTML' : 'Vue' }}</MyButton>
      </template>
    </MyCodeBlock>
    <h2>嵌套浮层</h2>
    <p>在全屏示例中点击“查看详情”。最上层面板独占键盘焦点，关闭后焦点回到原按钮。页首预览使用 contained 模式，仅作用于演示区域。</p>
    <h2>API</h2>
    <DocApiTable :props="meta.props" :events="meta.events" :slots="meta.slots" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, type Component } from 'vue'
import { Bell, Play, Maximize2, Code2, Info, Palette, RotateCw, Settings, ShieldCheck } from 'lucide-vue-next'
import silk from '../silk.webp'
import moonlake from '../moonlake.webp'
import { MyPreview, MySquircleIcon, MySegmented, MySelect, MyButton, MyCodeBlock, MyDrawer, MyModal, MyNavList, MyRange, type MyDrawerSide } from '@mingyue-ui/vue'
import DevicePicker from '../components/DevicePicker.vue'
import DocApiTable from '../components/DocApiTable.vue'
import { useDocMode } from '../composables/useDocMode'
import type { DocPageMeta } from '../data/docPages'
defineProps<{ meta: DocPageMeta; theme: string }>()
const { codeMode, setCodeMode } = useDocMode()
const icons: Record<string, Component> = { general: Settings, alerts: Bell, security: ShieldCheck, theme: Palette, about: Info }
const items = [
  { id: 'general', label: '通用设置' }, { id: 'alerts', label: '通知设置' },
  { id: 'security', label: '隐私与安全' }, { id: 'theme', label: '外观与主题' }, { id: 'about', label: '关于 MingYue UI' },
]
const selected = ref('general')
const sides = { left: '左侧', right: '右侧', top: '顶部', bottom: '底部' }
const side = ref<MyDrawerSide>('left')
const directions = Object.entries(sides).map(([value, label]) => ({ label, value }))
function setSide(value: string) {
  side.value = value as MyDrawerSide
  open.value = true
}
const vertical = computed(() => side.value === 'top' || side.value === 'bottom')
const size = ref('100%')
const open = ref(true)
const full = ref(false)
const details = ref(false)
const showCode = ref(false)
const width = ref(288)
const height = ref(250)
const alpha = ref(90)
const exampleFor = (opacity: number) => `<MyButton @click="open = true">打开设置</MyButton>
<MyDrawer v-model:open="open" title="系统设置" side="${side.value}"
  ${vertical.value ? 'height="' + height.value : 'width="' + width.value}px" :surface-opacity="${opacity / 100}" close-label="关闭">
  <MyNavList v-model="selected" :items="items" />
</MyDrawer>`
function reset() {
  side.value = 'left'
  size.value = '100%'
  open.value = true
  selected.value = 'general'
  showCode.value = false
  width.value = 288
  height.value = 250
  alpha.value = 90
}
</script>
