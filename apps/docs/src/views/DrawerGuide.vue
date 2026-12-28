<template>
  <div class="prose">
    <section class="demo" data-heading="交互预览">
      <div class="demo-bar">
        <strong><CirclePlay :size="20" />交互预览</strong>
        <DevicePicker v-model="size" />
        <button title="重置预览" aria-label="重置预览" @click="reset"><RotateCw :size="18" /></button>
      </div>
      <div class="demo-frame" :style="{ maxWidth: size }" :data-phone="size === '375px'">
        <MyButton v-if="!open" variant="primary" @click="open = true">打开抽屉</MyButton>
        <MyDrawer :key="side" v-model:open="open" contained title="系统设置" close-label="关闭演示" :side="side"
          :width="width + 'px'" :height="height + 'px'" :surface-opacity="0.6">
          <MyNavList v-model="selected" :items="items" aria-label="系统设置">
            <template #item-icon="{ item }"><component :is="icons[item.id]" :size="18" /></template>
          </MyNavList>
        </MyDrawer>
      </div>
      <div class="demo-foot">
        <span>抽屉方向</span>
        <div class="choices">
          <button v-for="(label, key) in sides" :key="key" :aria-pressed="side === key" @click="side = key; open = true">{{ label }}</button>
        </div>
        <button :aria-expanded="showCode" @click="showCode = !showCode"><Code2 :size="17" />{{ showCode ? '收起代码' : '查看代码' }}</button>
      </div>
      <MyCodeBlock v-if="showCode" :code="exampleFor(60)" language="vue" />
    </section>

    <h2>基础用法</h2>
    <p>使用 <code class="my-code">v-model:open</code> 控制显示和关闭。默认挂载到 body，按 Esc 或点击遮罩即可关闭。</p>
    <MyCodeBlock :code="exampleFor(alpha)" language="vue" />
    <h2>方向与尺寸</h2>
    <p>左右面板设置宽度，上下面板设置高度。全屏示例默认采用 90% 不透明度，适合文字密集的页面。上方风景预览采用 60%。</p>
    <div class="drawer-settings">
      <label>抽屉方向
        <select v-model="side" class="my-input">
          <option v-for="(label, key) in sides" :key="key" :value="key">{{ label }}</option>
        </select>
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
import { Bell, CirclePlay, Code2, Info, Palette, RotateCw, Settings, ShieldCheck } from 'lucide-vue-next'
import { MyButton, MyCodeBlock, MyDrawer, MyModal, MyNavList, MyRange, type MyDrawerSide } from '@mingyue-ui/vue'
import DevicePicker from '../components/DevicePicker.vue'
import DocApiTable from '../components/DocApiTable.vue'
import { useDocMode } from '../composables/useDocMode'
import type { DocPageMeta } from '../data/docPages'
defineProps<{ meta: DocPageMeta }>()
const { codeMode, setCodeMode } = useDocMode()
const icons: Record<string, Component> = { general: Settings, alerts: Bell, security: ShieldCheck, theme: Palette, about: Info }
const items = [
  { id: 'general', label: '通用设置' }, { id: 'alerts', label: '通知设置' },
  { id: 'security', label: '隐私与安全' }, { id: 'theme', label: '外观与主题' }, { id: 'about', label: '关于 MingYue UI' },
]
const selected = ref('general')
const sides = { left: '左侧', right: '右侧', top: '顶部', bottom: '底部' }
const side = ref<MyDrawerSide>('left')
const vertical = computed(() => side.value === 'top' || side.value === 'bottom')
const size = ref('100%')
const open = ref(true)
const full = ref(false)
const details = ref(false)
const showCode = ref(false)
const width = ref(264)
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
  width.value = 264
  height.value = 250
  alpha.value = 90
}
</script>
<style scoped>
.demo { border: 1px solid var(--doc-line); border-radius: 14px; overflow: hidden; background: var(--doc-surface); }
.demo-bar, .demo-foot, strong, .demo button { display: flex; align-items: center; gap: 9px; }
.demo-bar, .demo-foot { box-sizing: border-box; min-height: 54px; padding: 7px 19px; gap: 16px; font-size: 14px; flex-wrap: wrap; }
.demo button { justify-content: center; min-height: 30px; }
.demo-bar strong { margin-right: auto; font-size: 16px; }
.demo-bar strong svg { color: var(--doc-blue); }
.demo-bar > button { border-left: 1px solid var(--doc-line); padding-left: 16px; }
.demo-foot > button { margin-left: auto; }
.demo-frame {
  height: clamp(374px,25vw,470px); margin: auto; position: relative; isolation: isolate; container-type: inline-size; overflow: hidden;
  background: #102b50 url(../moonlake.webp) 75% center/cover; display: grid; place-items: center;
}
.demo-frame :deep(.my-drawer-layer) { --my-drawer-gap: 15px; background: transparent; }
.demo-frame :deep(.my-drawer) { border: 1px solid #b2e5ffad; --my-radius-xl: 16px; --my-lg-blur: 22px; }
.demo-frame :deep(.my-drawer-head) { border-bottom: none; font-size: 18px; padding: 14px 14px 12px 20px; }
.demo-frame :deep(.my-drawer-body) { padding: 4px 12px 12px; }
.demo-frame :deep(.my-nav-item) { font-size: 15px; min-height: 44px; gap: 14px; color: inherit; }
.demo-frame :deep(.my-nav-item[data-active=true]) { background: #2686ea61; color: var(--my-fg); box-shadow: inset 0 0 0 1px #64bdff4d; }
.drawer-settings { margin: 18px 0; display: flex; align-items: center; flex-wrap: wrap; gap: 20px; }
.drawer-settings label { display: grid; gap: 10px; flex: 1 1 140px; min-width: 0; }
.demo-frame[data-phone=true] { background-position: calc(100% + 185px) center; }
@media (width < 48rem) {
  .demo-frame { height: 360px; }
  .demo-bar, .demo-foot { padding: 6px 9px; gap: 6px; }
  .demo-bar strong { font-size: 14px; gap: 4px; }
  .demo-bar > button { padding-left: 8px; }
  .demo-foot > span { display: none; }

  .demo-foot > button { font-size: 12px; gap: 3px; }
}
@media (width < 32rem) {
  .demo-frame { background-position: calc(100% + 185px) center; }
}
@container (width < 340px) {
  .demo-frame :deep(.my-drawer-layer:is([data-side=left],[data-side=right]) .my-drawer) { max-width: calc(100% - 48px); }
  .demo-frame :deep(.my-nav-item) { gap: 8px; padding-inline: 6px; font-size: 14px; }
}
</style>
