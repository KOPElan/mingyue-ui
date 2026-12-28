<template>
  <MyPreview content-density="default" title="五种界面材质" :image="theme === 'light' ? silk : moonlake" height="16rem">
    <template #icon><MySquircleIcon surface="blue" size="sm"><Layers :size="17" /></MySquircleIcon></template>
    <template #actions>
      <MyFlex gap="xs" role="group" aria-label="材质用途">
        <MyChip v-for="item in materials" :key="item.label" :active="current === item"
          :aria-pressed="current === item" @click="current = item">{{ item.label }}</MyChip>
      </MyFlex>
    </template>
    <MyContainer max-width="22rem">
      <component :is="current.glass ? MyGlass : 'div'" :key="current.label" :class="current.classes" class="my-inset"
        :data-size="current.label === '导航' ? 'lg' : undefined">
        <MyFlex gap="md" align="center" :wrap="false">
          <MySquircleIcon surface="blue" size="md"><Moon :size="22" fill="currentColor" /></MySquircleIcon>
          <MyFlex direction="column" gap="xs">
            <strong>{{ current.name }}</strong>
            <span class="my-sm">明月 · {{ current.use }}</span>
          </MyFlex>
        </MyFlex>
      </component>
    </MyContainer>
    <template #footer>
      <code class="my-code">{{ current.token }}</code>
      <a class="my-navbar-link" :href="'#/' + current.page">查看{{ current.label }}示例 →</a>
    </template>
    <template #extra>
      <p class="my-sm my-muted my-flush" aria-live="polite">{{ current.detail }}</p>
    </template>
  </MyPreview>
</template>

<script setup lang="ts">
import { shallowRef } from 'vue'
import { Layers, Moon } from 'lucide-vue-next'
import { MyChip, MyContainer, MyFlex, MyGlass, MyPreview, MySquircleIcon } from '@mingyue-ui/vue'
import silk from '../silk.webp'
import moonlake from '../moonlake.webp'

defineProps<{ theme: string }>()
const materials = [
  { label: '页面', name: '基础画布', use: '长文与工作区', classes: 'my-canvas', glass: false,
    token: '--my-canvas-bg', page: 'page-layout', detail: '使用实色背景隔开壁纸，保持正文对比度。适合文件浏览和长时间阅读。' },
  { label: '卡片', name: '内容面板', use: '状态与表单', classes: 'my-panel', glass: false,
    token: '--my-canvas-surface', page: 'card', detail: '使用半透明底色和边缘阴影。卡片内不叠加背景模糊，适合长列表和嵌套控件。' },
  { label: '导航', name: '悬浮导航', use: '顶栏与入口', classes: 'my-navbar-pill my-pill', glass: true,
    token: '--my-nav-opacity', page: 'navbar', detail: '大号顶栏默认使用 52% 的背景不透明度。将导航放在滚动区外，保留壁纸折射和边缘高光。' },
  { label: '浮层', name: '轻量浮层', use: '菜单与快捷操作', classes: 'my-glass-popover', glass: true,
    token: '--my-lg-popover-alpha', page: 'popover-menu', detail: '短内容使用浮层玻璃。可在顶栏的主题与光学检查器调节玻璃参数，观察壁纸透出程度。' },
  { label: '弹窗', name: '对话面板', use: '确认与编辑', classes: 'my-glass-popover my-modal-panel', glass: true,
    token: '--my-modal-opacity-min', page: 'modal', detail: '弹窗默认不透明度下限为 86%，抽屉为 82%。用 surfaceOpacity 单独指定底色浓度，文字与按钮保持不透明。' },
]
const current = shallowRef(materials[2]!)
</script>
