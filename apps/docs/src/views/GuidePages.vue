<template>
  <!-- ─── Quickstart ─── -->
  <div v-if="pageId === 'quickstart'" style="display: flex; flex-direction: column; gap: 1.25rem;">
    <div class="docs-grid-3">
      <MyPanel sub style="padding: 1rem; display: flex; flex-direction: column; gap: 0.375rem;">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <strong>@mingyue-ui/core</strong>
          <MyBadge tone="success">v0.2.0</MyBadge>
        </div>
        <span style="font-size: 0.8125rem; color: var(--my-fg-muted); line-height: 1.5;">
          零框架依赖的 <code>my-*</code> 原子 CSS、双主题 Token、8 套强调色、5 套壁纸预设与 Chromium SVG 透镜折射引擎。
        </span>
      </MyPanel>

      <MyPanel sub style="padding: 1rem; display: flex; flex-direction: column; gap: 0.375rem;">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <strong>@mingyue-ui/vue</strong>
          <MyBadge tone="accent">31 组件</MyBadge>
        </div>
        <span style="font-size: 0.8125rem; color: var(--my-fg-muted); line-height: 1.5;">
          薄封装 Vue 3 组件、<code>v-my-glass</code> 指令、<code>useToast()</code>、<code>useAppHeader()</code> 与全套 Teleport 浮层。
        </span>
      </MyPanel>

      <MyPanel sub style="padding: 1rem; display: flex; flex-direction: column; gap: 0.375rem;">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <strong>@mingyue-ui/ai</strong>
          <MyBadge tone="info">AI-Native</MyBadge>
        </div>
        <span style="font-size: 0.8125rem; color: var(--my-fg-muted); line-height: 1.5;">
          <code>llms.txt</code>、<code>manifest.json</code>、Agent <code>SKILL.md</code> 与同构静态护栏校验器（Browser & CLI）。
        </span>
      </MyPanel>
    </div>

    <MyAlert tone="info" title="当前演进重点与 Roadmap">
      现阶段优先沉淀 MingYue 资产，持续完善 <strong>Core CSS</strong>、<strong>Vue 3 组件库</strong> 与本速查文档站。<code>@mingyue-ui/react</code> 薄封装已规划为未来 Roadmap，待 Vue 与 Core 体系完全稳定后推进。
    </MyAlert>

    <DocDemoCard
      title="Vue 3 项目接入"
      description="消费 @mingyue-ui/vue 时请同时引入 Core CSS 与 Vue CSS（包含 MyDock 与 MyAmbientBackground 的定位样式），并在挂载前调用 ensureLiquidDefsRoot()。"
      :vue-code="vueInstallCode"
      :html-code="htmlInstallCode"
    >
      <div class="docs-preview-row">
        <MyBadge tone="accent">按需导入或插件全量注册</MyBadge>
        <MyBadge tone="neutral">无需 Tailwind</MyBadge>
        <MyBadge tone="neutral">原生 CSS 变量主题</MyBadge>
        <MyButton variant="primary" size="sm" @click="$emit('navigate', 'my-button')">
          浏览组件速查 →
        </MyButton>
      </div>
    </DocDemoCard>

    <MyPanel style="padding: 1.125rem;">
      <h3 class="docs-section-title">常用资源入口</h3>
      <div class="docs-preview-row">
        <a class="my-btn" data-variant="secondary" data-size="sm" href="./html/" target="_blank" rel="noopener">
          打开纯 HTML Demo (/html/)
        </a>
        <a class="my-btn" data-variant="soft" data-size="sm" href="./llms.txt" target="_blank" rel="noopener">
          查看 llms.txt
        </a>
        <a class="my-btn" data-variant="soft" data-size="sm" href="./manifest.json" target="_blank" rel="noopener">
          查看 manifest.json
        </a>
        <MyButton variant="ghost" size="sm" @click="$emit('navigate', 'ai-toolkit')">
          在线运行 AI 规范检查 →
        </MyButton>
      </div>
    </MyPanel>
  </div>

  <!-- ─── Optical System ─── -->
  <div v-else-if="pageId === 'optical-system'" style="display: flex; flex-direction: column; gap: 1.25rem;">
    <MyAlert tone="warning" title="Chromium 合成器硬约束">
      任何祖先元素一旦拥有 <code>backdrop-filter</code> 或位于 <code>overflow-y: auto</code> 滚动容器内，子元素的 <code>backdrop-filter</code> 都会被 Chromium 静默丢弃。请严格遵守下述四层分工。
    </MyAlert>

    <div class="docs-grid-2">
      <MyPanel style="padding: 1.125rem; display: flex; flex-direction: column; gap: 0.625rem;">
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          <MyBadge tone="accent">Layer 1</MyBadge>
          <strong>Floating Glass (.my-glass)</strong>
        </div>
        <p style="margin: 0; font-size: 0.8125rem; color: var(--my-fg-muted); line-height: 1.6;">
          真实 <code>backdrop-filter</code> + SVG 透镜折射。仅用于顶部悬浮条、Dock、弹窗本体、下拉浮层。
        </p>
        <div style="padding-top: 0.25rem;">
          <MyGlass pill style="display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.45rem 0.9rem; font-size: 0.8125rem;">
            <span>实时折射玻璃条</span>
          </MyGlass>
        </div>
      </MyPanel>

      <MyPanel style="padding: 1.125rem; display: flex; flex-direction: column; gap: 0.625rem;">
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          <MyBadge tone="success">Layer 2</MyBadge>
          <strong>Crystal Capsule (.my-capsule)</strong>
        </div>
        <p style="margin: 0; font-size: 0.8125rem; color: var(--my-fg-muted); line-height: 1.6;">
          纯 CSS 高光与半透明渐变，<strong>零 backdrop-filter</strong>。可安全放置于滚动容器和卡片内部。
        </p>
        <div>
          <MyCapsule>
            <MyButton variant="ghost" size="xs">筛选</MyButton>
            <MyButton variant="ghost" size="xs">排序</MyButton>
            <MyButton variant="primary" size="xs">新建</MyButton>
          </MyCapsule>
        </div>
      </MyPanel>

      <MyPanel style="padding: 1.125rem; display: flex; flex-direction: column; gap: 0.625rem;">
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          <MyBadge tone="info">Layer 3</MyBadge>
          <strong>Calm Canvas (.my-panel / .my-sidebar)</strong>
        </div>
        <p style="margin: 0; font-size: 0.8125rem; color: var(--my-fg-muted); line-height: 1.6;">
          低干扰的半透明内容工作区，保证长时间阅读表格、表单与文档不疲劳。窗口背景采用兄妹级 <code>.my-window-glass-bg</code>。
        </p>
        <MyPanel sub style="padding: 0.625rem 0.875rem; font-size: 0.8125rem; color: var(--my-fg-muted);">
          子面板（.my-subpanel）提供柔和分层
        </MyPanel>
      </MyPanel>

      <MyPanel style="padding: 1.125rem; display: flex; flex-direction: column; gap: 0.625rem;">
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          <MyBadge tone="danger">Layer 4</MyBadge>
          <strong>Overlay Scrim (.my-modal-backdrop)</strong>
        </div>
        <p style="margin: 0; font-size: 0.8125rem; color: var(--my-fg-muted); line-height: 1.6;">
          纯半透明暗色遮罩，<strong>严禁</strong>在此层添加任何 <code>backdrop-blur-*</code>，确保内部玻璃弹窗模糊完整。
        </p>
        <div style="height: 36px; border-radius: 0.625rem; background: rgba(0,0,0,0.48); display: flex; align-items: center; justify-content: center; font-size: 0.75rem; color: #e2e8f0;">
          仅暗化 · 零 blur
        </div>
      </MyPanel>
    </div>

    <MyPanel style="padding: 1.125rem;">
      <h3 class="docs-section-title">自定义 CSS 必须遵守的声明顺序</h3>
      <div class="keep-light-text">
        <pre class="docs-code-block"><code>/* ✅ 正确：-webkit-backdrop-filter 必须在标准属性之前（适配 LightningCSS 编译） */
.custom-glass {
  -webkit-backdrop-filter: blur(var(--my-lg-blur)) saturate(160%);
  backdrop-filter: blur(var(--my-lg-blur)) saturate(160%);
}</code></pre>
      </div>
    </MyPanel>
  </div>

  <!-- ─── AI Toolkit ─── -->
  <div v-else-if="pageId === 'ai-toolkit'" style="display: flex; flex-direction: column; gap: 1.25rem;">
    <MyPanel style="padding: 1.125rem; display: flex; flex-direction: column; gap: 0.875rem;">
      <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem;">
        <div>
          <h3 style="margin: 0; font-size: 0.9375rem; font-weight: 600;">实时光学护栏检查器（Browser-side）</h3>
          <p style="margin: 0.25rem 0 0; font-size: 0.8125rem; color: var(--my-fg-muted);">
            直接调用 <code>@mingyue-ui/ai/checker</code> 中的同构函数 <code>checkSource()</code>，零后端依赖实时扫描。
          </p>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 0.375rem;">
          <MyChip :active="activePreset === 'clean'" @click="applySnippet('clean')">合规示例</MyChip>
          <MyChip :active="activePreset === 'nested'" @click="applySnippet('nested')">嵌套玻璃</MyChip>
          <MyChip :active="activePreset === 'backdrop'" @click="applySnippet('backdrop')">遮罩模糊</MyChip>
          <MyChip :active="activePreset === 'webkit'" @click="applySnippet('webkit')">属性顺序</MyChip>
        </div>
      </div>

      <MyTextarea
        v-model="checkerCode"
        :rows="7"
        style="font-family: var(--my-font-mono); font-size: 0.8rem;"
      />

      <MyAlert
        v-if="diagnostics.length === 0"
        tone="success"
        title="✓ MingYue UI 规范校验通过（0 errors, 0 warnings）"
      >
        当前代码片段符合四层光学材质与 Chromium 合成器约束。
      </MyAlert>

      <div v-else style="display: flex; flex-direction: column; gap: 0.5rem;">
        <MyAlert
          v-for="(d, idx) in diagnostics"
          :key="`${d.ruleId}-${d.line}-${idx}`"
          :tone="d.severity === 'error' ? 'danger' : 'warning'"
          :title="`[${d.severity.toUpperCase()}] 第 ${d.line} 行 · ${d.ruleId}`"
        >
          <div>{{ d.message }}</div>
          <div style="margin-top: 0.25rem; opacity: 0.9;">建议修复：{{ d.fix }}</div>
        </MyAlert>
      </div>
    </MyPanel>

    <MyPanel style="padding: 1.125rem;">
      <h3 class="docs-section-title">CLI 接入与机器可读规范</h3>
      <div class="keep-light-text" style="margin-bottom: 0.75rem;">
        <pre class="docs-code-block"><code># 将 SKILL.md 护栏规则写入你的项目（支持 agents | claude | cursor）
npx @mingyue-ui/ai init --target agents

# 在 CI 或本地扫描 CSS / Vue / HTML / JSX 文件
npx @mingyue-ui/ai check src/

# 输出给 AI Agent 的速查摘要或结构化清单
npx @mingyue-ui/ai llms
npx @mingyue-ui/ai llms --manifest</code></pre>
      </div>
      <div class="docs-preview-row">
        <a class="my-btn" data-variant="soft" data-size="sm" href="./llms.txt" target="_blank" rel="noopener">
          打开 /llms.txt
        </a>
        <a class="my-btn" data-variant="soft" data-size="sm" href="./manifest.json" target="_blank" rel="noopener">
          打开 /manifest.json
        </a>
      </div>
    </MyPanel>
  </div>

  <!-- ─── Core CSS: Surfaces & Icons ─── -->
  <div v-else-if="pageId === 'core-surfaces'" style="display: flex; flex-direction: column; gap: 1.25rem;">
    <MyPanel style="padding: 1.125rem;">
      <h3 class="docs-section-title">图标砖（.my-icon-tile）11 种光感表面</h3>
      <div class="docs-preview-row">
        <div
          v-for="s in iconSurfaces"
          :key="s"
          style="display: flex; flex-direction: column; align-items: center; gap: 0.375rem; min-width: 60px;"
        >
          <MySquircleIcon :surface="s" size="md">{{ s.slice(0, 1).toUpperCase() }}</MySquircleIcon>
          <code style="font-size: 0.6875rem; color: var(--my-fg-muted);">{{ s }}</code>
        </div>
      </div>
    </MyPanel>

    <MyPanel style="padding: 1.125rem;">
      <h3 class="docs-section-title">无底色裸图标（.my-bare-icon）9 种色调</h3>
      <div class="docs-preview-row">
        <div
          v-for="t in bareTones"
          :key="t"
          style="display: flex; align-items: center; gap: 0.375rem; padding: 0.375rem 0.625rem; border-radius: 0.625rem; background: var(--my-canvas-sub);"
        >
          <MySquircleIcon bare :tone="t" size="sm">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v8M8 12h8" />
            </svg>
          </MySquircleIcon>
          <code style="font-size: 0.72rem;">{{ t }}</code>
        </div>
      </div>
    </MyPanel>

    <div class="my-table-wrap">
      <table class="my-table">
        <thead>
          <tr>
            <th>类名</th>
            <th>层级</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in surfaceClasses" :key="item.cls">
            <td><code>{{ item.cls }}</code></td>
            <td><MyBadge :tone="item.tone">{{ item.layer }}</MyBadge></td>
            <td style="color: var(--my-fg-muted);">{{ item.desc }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- ─── Core CSS: Data & Typography ─── -->
  <div v-else-if="pageId === 'core-data'" style="display: flex; flex-direction: column; gap: 1.25rem;">
    <DocDemoCard
      title="表格、空状态、加载与骨架屏"
      description="内置零框架依赖的状态原子类，自动适配深浅双主题。"
      :html-code="coreDataHtml"
    >
      <div class="docs-grid-2">
        <MyPanel sub style="padding: 1rem; display: flex; flex-direction: column; gap: 0.625rem;">
          <div style="font-size: 0.8125rem; font-weight: 600;">Spinner & Skeleton</div>
          <div style="display: flex; align-items: center; gap: 0.75rem;">
            <span class="my-spinner" data-size="sm" />
            <span class="my-spinner" />
            <div style="flex: 1; display: flex; flex-direction: column; gap: 0.375rem;">
              <div class="my-skeleton" style="height: 12px; width: 78%;" />
              <div class="my-skeleton" style="height: 10px; width: 52%;" />
            </div>
          </div>
        </MyPanel>

        <MyPanel sub style="padding: 1rem;">
          <div class="my-empty" style="padding: 0.75rem 0.5rem;">
            暂无匹配的记录（.my-empty）
          </div>
        </MyPanel>
      </div>

      <div class="my-table-wrap">
        <table class="my-table">
          <thead>
            <tr>
              <th>服务</th>
              <th>状态</th>
              <th>端口</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>mingyue-ui-docs</code></td>
              <td><MyBadge tone="success">运行中</MyBadge></td>
              <td style="color: var(--my-fg-muted);">7071</td>
            </tr>
            <tr>
              <td><code>mingyue-core</code></td>
              <td><MyBadge tone="accent">v0.2.0</MyBadge></td>
              <td style="color: var(--my-fg-muted);">—</td>
            </tr>
          </tbody>
        </table>
      </div>
    </DocDemoCard>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { checkSource } from '@mingyue-ui/ai/checker'
import {
  MyAlert,
  MyBadge,
  MyButton,
  MyCapsule,
  MyChip,
  MyGlass,
  MyPanel,
  MySquircleIcon,
  MyTextarea,
  type MyBadgeTone,
  type MyIconSurface,
  type MyIconTone,
} from '@mingyue-ui/vue'
import DocDemoCard from '../components/DocDemoCard.vue'
import { AI_CHECKER_PRESETS, type AiPresetKey } from '../data/aiPresets'

defineProps<{
  pageId: string
}>()

defineEmits<{
  navigate: [id: string]
}>()

const vueInstallCode = `// main.ts
import '@mingyue-ui/core/css'
import '@mingyue-ui/vue/css'
import { createApp } from 'vue'
import { MingYueUIPlugin, ensureLiquidDefsRoot } from '@mingyue-ui/vue'
import App from './App.vue'

ensureLiquidDefsRoot()
createApp(App).use(MingYueUIPlugin).mount('#app')`

const htmlInstallCode = `<link rel="stylesheet" href="@mingyue-ui/core/css" />
<script src="@mingyue-ui/core/global"><\/script>
<script>
  MingYueUI.initMingYueUI({ defaultMode: 'dark', defaultAccent: 'blue' })
<\/script>

<div class="my-glass my-pill" data-my-glass>
  <button class="my-btn" data-variant="primary" data-size="sm">开始使用</button>
</div>`

const coreDataHtml = `<div class="my-table-wrap">
  <table class="my-table">
    <thead><tr><th>服务</th><th>状态</th></tr></thead>
    <tbody><tr><td>mingyue-ui</td><td>运行中</td></tr></tbody>
  </table>
</div>
<span class="my-spinner"></span>
<div class="my-skeleton" style="height: 14px; width: 60%;"></div>
<div class="my-empty">暂无数据</div>`

const iconSurfaces: MyIconSurface[] = [
  'white',
  'silver',
  'blue',
  'navy',
  'cyan',
  'violet',
  'emerald',
  'amber',
  'rose',
  'slate',
  'obsidian',
]

const bareTones: MyIconTone[] = [
  'sky',
  'indigo',
  'cyan',
  'teal',
  'violet',
  'emerald',
  'amber',
  'rose',
  'slate',
]

const surfaceClasses: { cls: string; layer: string; tone: MyBadgeTone; desc: string }[] = [
  { cls: '.my-glass / .my-pill', layer: 'L1', tone: 'accent', desc: '真实 backdrop-filter 悬浮液态玻璃条' },
  { cls: '.my-glass-popover', layer: 'L1', tone: 'accent', desc: '高透浮层玻璃材质（跟随 --my-lg-popover-alpha）' },
  { cls: '.my-capsule', layer: 'L2', tone: 'success', desc: '零 blur 水晶光泽胶囊，适合滚动区域按钮组' },
  { cls: '.my-panel / .my-subpanel', layer: 'L3', tone: 'info', desc: '低干扰工作区面板与次级内嵌面板' },
  { cls: '.my-window-shell / .my-window-glass-bg', layer: 'L3', tone: 'info', desc: '应用窗口壳与兄妹级模糊背景层' },
  { cls: '.my-window-top-scrim / .my-header-scrim', layer: 'L3', tone: 'neutral', desc: '悬浮标题栏下方的平滑渐隐遮罩' },
  { cls: '.my-sticky-bar', layer: 'L2', tone: 'success', desc: '内容区吸顶操作栏（无嵌套模糊冲突）' },
  { cls: '.my-modal-backdrop / .my-sidebar-backdrop', layer: 'L4', tone: 'danger', desc: '纯半透明暗色遮罩，禁止叠加 backdrop-blur' },
]

const activePreset = ref<AiPresetKey>('clean')
const checkerCode = ref(AI_CHECKER_PRESETS.clean)

function applySnippet(key: AiPresetKey) {
  activePreset.value = key
  checkerCode.value = AI_CHECKER_PRESETS[key]
}

const diagnostics = computed(() => checkSource('Example.vue', checkerCode.value))
</script>
