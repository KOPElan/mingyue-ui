export type DocGroupId =
  | 'guide'
  | 'core'
  | 'surfaces'
  | 'layout'
  | 'controls'
  | 'forms'
  | 'display'
  | 'overlays'

export interface ApiPropRow {
  name: string
  type: string
  default?: string
  desc: string
}

export interface ApiEventRow {
  name: string
  payload: string
  desc: string
}

export interface ApiSlotRow {
  name: string
  desc: string
}

export interface DocPageMeta {
  id: string
  title: string
  subtitle: string
  group: DocGroupId
  badge?: string
  keywords: string[]
  vueCode?: string
  htmlCode?: string
  props?: ApiPropRow[]
  events?: ApiEventRow[]
  slots?: ApiSlotRow[]
}

export const DOC_GROUPS: { id: DocGroupId; label: string }[] = [
  { id: 'guide', label: '入门指南' },
  { id: 'core', label: 'Core CSS 基础' },
  { id: 'surfaces', label: '表面材质' },
  { id: 'layout', label: '布局与窗口' },
  { id: 'controls', label: '按钮与切换' },
  { id: 'forms', label: '表单输入' },
  { id: 'display', label: '反馈与数据' },
  { id: 'overlays', label: '浮层与桌面' },
]

export const DOC_PAGES: DocPageMeta[] = [
  // ─── Guide ───
  {
    id: 'quickstart',
    title: '快速开始',
    subtitle: '零依赖 Core CSS、Vue 3 薄封装与 AI 工具链的一站式接入指南。React 支持已列入未来 roadmap。',
    group: 'guide',
    badge: 'v0.2.0',
    keywords: ['install', 'setup', 'quickstart', '入门', '安装', 'vue', 'core', 'ai'],
  },
  {
    id: 'optical-system',
    title: '四层光学材质规范',
    subtitle: '从 MingYue 桌面沉淀的四层表面分工，避免 Chromium 嵌套 backdrop-filter 导致的模糊失效。',
    group: 'guide',
    badge: '规范',
    keywords: ['glass', 'blur', 'refraction', 'chromium', 'backdrop-filter', '光学', '折射', '材质'],
  },
  {
    id: 'ai-toolkit',
    title: 'AI 原生工具链',
    subtitle: '直接在浏览器内试玩 @mingyue-ui/ai/checker 实时静态校验，查看 llms.txt 与 manifest.json。',
    group: 'guide',
    badge: 'AI',
    keywords: ['ai', 'checker', 'llms.txt', 'manifest', 'skill', '校验', 'guardrail'],
  },

  // ─── Core CSS ───
  {
    id: 'core-surfaces',
    title: '表面、布局与工具类',
    subtitle: '零框架依赖的 my-* CSS 类名速查，直接覆盖玻璃条、水晶胶囊、面板、标题栏渐隐遮罩与图标砖。',
    group: 'core',
    keywords: ['css', 'class', 'my-glass', 'my-capsule', 'my-panel', 'my-icon-tile', 'my-bare-icon'],
  },
  {
    id: 'core-data',
    title: '表格、排版与状态类',
    subtitle: '适用于暗色与浅色双主题的表格、正文排版、空状态、骨架屏与加载动画原子类。',
    group: 'core',
    keywords: ['table', 'prose', 'spinner', 'skeleton', 'empty', '表格', '空状态', '骨架屏'],
  },

  // ─── Surfaces ───
  {
    id: 'my-glass',
    title: 'MyGlass / v-my-glass',
    subtitle: '真实 backdrop-filter + Chromium SVG 透镜折射表面，仅用于悬浮条、弹窗和 Dock 等第 1 层容器。',
    group: 'surfaces',
    badge: 'L1',
    keywords: ['MyGlass', 'v-my-glass', 'vMyGlass', 'glass', 'liquid', 'pill', '玻璃', '折射'],
    vueCode: `<MyGlass pill hover style="padding: 0.5rem 0.875rem; display: inline-flex; gap: 0.5rem;">
  <span>Liquid Glass</span>
  <MyButton variant="primary" size="xs">操作</MyButton>
</MyGlass>

<!-- 或直接作为指令使用 -->
<nav v-my-glass class="my-glass my-pill">…</nav>`,
    htmlCode: `<div class="my-glass my-pill my-glass-hover" data-my-glass style="padding: 8px 14px;">
  <span>Liquid Glass</span>
  <button class="my-btn" data-variant="primary" data-size="xs">操作</button>
</div>`,
    props: [
      { name: 'as', type: 'string', default: "'div'", desc: '渲染的 HTML 标签或组件名' },
      { name: 'pill', type: 'boolean', default: 'false', desc: '附加 .my-pill 全圆角胶囊样式' },
      { name: 'popover', type: 'boolean', default: 'false', desc: '附加 .my-glass-popover 浮层高透 tint' },
      { name: 'hover', type: 'boolean', default: 'false', desc: '附加 .my-glass-hover 悬浮高亮反馈' },
    ],
    slots: [{ name: 'default', desc: '玻璃容器内部内容' }],
  },
  {
    id: 'my-capsule',
    title: 'MyCapsule',
    subtitle: '零 backdrop-filter 的水晶光泽胶囊容器，专用于滚动区域内的按钮组、筛选栏和工具条。',
    group: 'surfaces',
    badge: 'L2',
    keywords: ['MyCapsule', 'capsule', 'toolbar', '胶囊', '按钮组'],
    vueCode: `<MyCapsule>
  <MyButton variant="ghost" size="sm">列表</MyButton>
  <MyButton variant="ghost" size="sm">网格</MyButton>
  <MyButton variant="primary" size="sm">新建</MyButton>
</MyCapsule>`,
    htmlCode: `<div class="my-capsule">
  <button class="my-btn" data-variant="ghost" data-size="sm">列表</button>
  <button class="my-btn" data-variant="ghost" data-size="sm">网格</button>
  <button class="my-btn" data-variant="primary" data-size="sm">新建</button>
</div>`,
    props: [{ name: 'as', type: 'string', default: "'div'", desc: '渲染的 HTML 标签名' }],
    slots: [{ name: 'default', desc: '胶囊内部控件或按钮组' }],
  },
  {
    id: 'my-panel',
    title: 'MyPanel',
    subtitle: '低干扰的第 3 层内容承托面板（Calm Canvas），提供主面板与子面板两种对比度层次。',
    group: 'surfaces',
    badge: 'L3',
    keywords: ['MyPanel', 'panel', 'subpanel', 'card', '面板', '卡片'],
    vueCode: `<MyPanel style="padding: 1rem;">
  <h4>主工作区面板</h4>
  <MyPanel sub style="padding: 0.75rem; margin-top: 0.5rem;">
    嵌套的子面板区域
  </MyPanel>
</MyPanel>`,
    htmlCode: `<div class="my-panel" style="padding: 16px;">
  <h4>主工作区面板</h4>
  <div class="my-subpanel" style="padding: 12px; margin-top: 8px;">
    嵌套的子面板区域
  </div>
</div>`,
    props: [
      { name: 'as', type: 'string', default: "'div'", desc: '渲染的 HTML 标签名' },
      { name: 'sub', type: 'boolean', default: 'false', desc: '切换为 .my-subpanel 更轻的次级面板' },
    ],
    slots: [{ name: 'default', desc: '面板内容' }],
  },

  // ─── Layout ───
  {
    id: 'my-sidebar',
    title: 'MySplitLayout & MySidebar',
    subtitle: '桌面端双/三栏分屏与可折叠侧边栏，内置移动端 Drawer 抽屉与无模糊遮罩层。',
    group: 'layout',
    keywords: ['MySplitLayout', 'MySidebar', 'sidebar', 'drawer', 'collapse', '侧边栏', '折叠', '分栏'],
    vueCode: `<MySplitLayout style="min-height: 240px;">
  <template #left>
    <MySidebar v-model:collapsed="collapsed" side="left" width="220px">
      <!-- 侧边栏导航 -->
    </MySidebar>
  </template>
  <main style="padding: 1rem;">主内容区域</main>
  <template #right>
    <MySidebar side="right" :collapsed="inspectorHidden" width="260px">
      <!-- 检查器面板 -->
    </MySidebar>
  </template>
</MySplitLayout>`,
    htmlCode: `<div class="my-split-shell">
  <aside class="my-sidebar" data-side="left" data-collapsed="false" style="--my-sidebar-w: 220px;">…</aside>
  <div class="my-split-main">主内容区域</div>
</div>`,
    props: [
      { name: 'side', type: "'left' | 'right'", default: "'left'", desc: '侧边栏停靠方向' },
      { name: 'collapsed', type: 'boolean', default: 'false', desc: '桌面端折叠状态（支持 v-model）' },
      { name: 'width', type: 'string', default: "'240px'", desc: '展开宽度 CSS 变量值' },
      { name: 'drawer', type: 'boolean', default: 'false', desc: '启用移动端抽屉模式' },
      { name: 'mobileOpen', type: 'boolean', default: 'false', desc: '抽屉展开状态（支持 v-model）' },
    ],
    events: [
      { name: 'update:collapsed', payload: '(value: boolean)', desc: '折叠状态变更时触发' },
      { name: 'update:mobileOpen', payload: '(value: boolean)', desc: '抽屉显隐变更时触发' },
    ],
    slots: [
      { name: 'left / right (MySplitLayout)', desc: '左右侧边栏插槽' },
      { name: 'default', desc: '主区域或侧边栏内容' },
    ],
  },
  {
    id: 'my-window-modal',
    title: 'MyWindowModal / MyAppShell / HeaderPortal',
    subtitle: 'MingYue 标志性的多窗口应用壳、全屏页壳与标题栏投射组合，内置兄妹级模糊背景避免嵌套缺陷。',
    group: 'layout',
    badge: '特色',
    keywords: ['MyWindowModal', 'MyAppShell', 'MyHeaderPortal', 'useAppHeader', 'window', '窗口', '应用壳', '标题栏'],
    vueCode: `<MyWindowModal v-model:open="open" v-model:maximized="max" title="文件管理器">
  <template #icon>
    <MySquircleIcon surface="amber" size="xs">F</MySquircleIcon>
  </template>
  <WindowContent />
</MyWindowModal>

<!-- 子组件内动态投射到窗口标题栏中央并注册刷新按钮 -->
<MyHeaderPortal position="center">
  <MySearchInput v-model="q" variant="glass" size="sm" />
</MyHeaderPortal>
<script setup>
useAppHeader({ refresh: { title: '刷新', handler: reload } })
</script>`,
    htmlCode: `<div class="my-modal-backdrop">
  <div class="my-window-shell">
    <div class="my-window-glass-bg" aria-hidden="true"></div>
    <header><!-- 悬浮 .my-glass.my-pill 标题栏 --></header>
    <div><!-- 窗口内容 --></div>
  </div>
</div>`,
    props: [
      { name: 'open', type: 'boolean', default: 'false', desc: '控制窗口显隐（v-model:open）' },
      { name: 'title', type: 'string', default: "''", desc: '左上角标题栏文案' },
      { name: 'maximized', type: 'boolean', default: 'false', desc: '最大化状态（v-model:maximized）' },
      { name: 'showFullscreen', type: 'boolean', default: 'true', desc: '是否显示独立全屏页入口按钮' },
      { name: 'showMaximize', type: 'boolean', default: 'true', desc: '是否显示最大化/还原按钮' },
      { name: 'flexContent', type: 'boolean', default: 'false', desc: '将内容区切换为固定高 flex 列布局' },
      { name: 'position (HeaderPortal)', type: "'center' | 'extra'", default: "'extra'", desc: '投射至标题栏中央或右侧操作组' },
    ],
    events: [
      { name: 'update:open', payload: '(value: boolean)', desc: '关闭窗口时触发' },
      { name: 'update:maximized', payload: '(value: boolean)', desc: '切换最大化状态' },
      { name: 'fullscreen', payload: '()', desc: '点击全屏页按钮时触发' },
    ],
    slots: [
      { name: 'icon / center / actions', desc: '标题栏图标、中央区域、右侧操作按钮插槽' },
      { name: 'default', desc: '窗口或应用页正文内容' },
    ],
  },

  // ─── Controls ───
  {
    id: 'my-button',
    title: 'MyButton',
    subtitle: '全系统统一的胶囊交互按钮，支持 6 种语义变体、7 档尺寸及加载状态。',
    group: 'controls',
    keywords: ['MyButton', 'button', 'primary', 'ghost', 'danger', '按钮'],
    vueCode: `<MyButton variant="primary">主要操作</MyButton>
<MyButton variant="secondary">次要操作</MyButton>
<MyButton variant="soft">柔和强调</MyButton>
<MyButton variant="ghost">幽灵按钮</MyButton>
<MyButton variant="danger">危险操作</MyButton>
<MyButton variant="danger-solid">确认删除</MyButton>
<MyButton variant="primary" loading>处理中…</MyButton>`,
    htmlCode: `<button class="my-btn" data-variant="primary" data-size="md">主要操作</button>
<button class="my-btn" data-variant="secondary" data-size="sm">次要操作</button>
<button class="my-btn" data-variant="soft" data-size="sm">柔和强调</button>
<button class="my-btn" data-variant="ghost" data-size="icon-sm">×</button>
<button class="my-btn" data-variant="danger" data-size="sm">危险操作</button>`,
    props: [
      { name: 'variant', type: "'primary' | 'secondary' | 'soft' | 'ghost' | 'danger' | 'danger-solid'", default: "'secondary'", desc: '按钮视觉语义' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm' | 'icon-xs'", default: "'md'", desc: '按钮尺寸与方形图标尺寸' },
      { name: 'type', type: "'button' | 'submit' | 'reset'", default: "'button'", desc: '原生 button type' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '禁用状态' },
      { name: 'loading', type: 'boolean', default: 'false', desc: '显示加载旋转指示器并自动禁用' },
    ],
    events: [{ name: 'click', payload: '(event: MouseEvent)', desc: '点击按钮触发' }],
    slots: [{ name: 'default', desc: '按钮文字或图标' }],
  },
  {
    id: 'my-segmented',
    title: 'MySegmented & MyChip',
    subtitle: '零模糊的分段选项卡与筛选标签，在暗色/浅色主题与滚动区内部均保持高对比度。',
    group: 'controls',
    keywords: ['MySegmented', 'MyChip', 'tabs', 'filter', '分段', '标签', '筛选'],
    vueCode: `<MySegmented
  v-model="view"
  :options="[
    { value: 'overview', label: '概览' },
    { value: 'tasks', label: '任务', badge: 4 },
    { value: 'logs', label: '日志' },
  ]"
/>

<MyChip :active="cat === 'all'" @click="cat = 'all'">全部</MyChip>`,
    htmlCode: `<div class="my-segmented" role="tablist">
  <button class="my-tab" data-active="true">概览</button>
  <button class="my-tab" data-active="false">任务</button>
</div>
<button class="my-chip" data-active="true">全部</button>`,
    props: [
      { name: 'modelValue (Segmented)', type: 'string', default: '—', desc: '当前选中项 value' },
      { name: 'options (Segmented)', type: 'MySegmentedOption[]', default: '—', desc: '包含 value、label、可选 badge' },
      { name: 'active (Chip)', type: 'boolean', default: 'false', desc: '筛选标签激活状态' },
      { name: 'disabled (Chip)', type: 'boolean', default: 'false', desc: '禁用筛选标签' },
    ],
    events: [
      { name: 'update:modelValue', payload: '(value: string)', desc: '分段选项变更' },
      { name: 'click', payload: '(event: MouseEvent)', desc: '点击标签' },
    ],
  },

  // ─── Forms ───
  {
    id: 'my-input',
    title: 'MyInput / MyTextarea / MySelect',
    subtitle: '统一的暗色/浅色自适应表单控件，内置 data-invalid 校验态样式。',
    group: 'forms',
    keywords: ['MyInput', 'MyTextarea', 'MySelect', 'form', 'input', 'select', '输入框', '下拉'],
    vueCode: `<MyInput v-model="name" placeholder="请输入名称…" />
<MyInput v-model="bad" :invalid="true" placeholder="校验失败状态" />
<MySelect v-model="env" :options="[{ value: 'dev', label: '开发环境' }, { value: 'prod', label: '生产环境' }]" />
<MyTextarea v-model="note" :rows="3" placeholder="多行备注…" />`,
    htmlCode: `<input class="my-input" placeholder="请输入名称…" />
<select class="my-select"><option>开发环境</option></select>
<textarea class="my-textarea" rows="3" placeholder="多行备注…"></textarea>`,
    props: [
      { name: 'modelValue', type: 'string | number', default: '—', desc: '双向绑定值' },
      { name: 'options (Select)', type: 'MySelectOption[]', default: '[]', desc: '选项数组（也支持默认插槽写 <option>）' },
      { name: 'rows (Textarea)', type: 'number', default: '3', desc: '默认文本行数' },
      { name: 'invalid', type: 'boolean', default: 'false', desc: '显示红色校验错误描边与 aria-invalid' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '禁用状态' },
    ],
    events: [{ name: 'update:modelValue', payload: '(value: string)', desc: '输入或选项变更时触发' }],
  },
  {
    id: 'my-range',
    title: 'MyRange',
    subtitle: '无 Chrome 原生灰框的光学滑块控件，支持 --my-range-pct 自动进度填充与主题色联动。',
    group: 'forms',
    keywords: ['MyRange', 'slider', 'range', '滑块', '折射'],
    vueCode: `<MyRange v-model="blur" :min="0" :max="24" :step="1" />`,
    htmlCode: `<input type="range" class="my-range" min="0" max="24" value="4" style="--my-range-pct: 16.7%;" />`,
    props: [
      { name: 'modelValue', type: 'number', default: '—', desc: '当前数值' },
      { name: 'min / max / step', type: 'number', default: '0 / 100 / 1', desc: '范围与步长' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '禁用状态' },
    ],
    events: [{ name: 'update:modelValue', payload: '(value: number)', desc: '拖动滑块输出数值型结果' }],
  },
  {
    id: 'my-toggle',
    title: 'MyCheckbox & MySwitch',
    subtitle: '适配系统强调色的复选框与滑动开关。',
    group: 'forms',
    keywords: ['MyCheckbox', 'MySwitch', 'toggle', 'switch', 'checkbox', '开关', '复选框'],
    vueCode: `<MyCheckbox v-model="agree" label="我已阅读光学规范" />
<MySwitch v-model="autoHide" label="全屏时自动隐藏 Dock" />`,
    htmlCode: `<label style="display: inline-flex; align-items: center; gap: 8px;">
  <input type="checkbox" class="my-checkbox" checked />
  <span>我已阅读光学规范</span>
</label>
<button class="my-switch" data-checked="true"></button>`,
    props: [
      { name: 'modelValue', type: 'boolean', default: 'false', desc: '勾选或开关状态' },
      { name: 'label', type: 'string', default: "''", desc: '文字标签（也可用默认插槽自定义）' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '禁用状态' },
    ],
    events: [{ name: 'update:modelValue', payload: '(value: boolean)', desc: '切换状态时触发' }],
  },
  {
    id: 'my-search-input',
    title: 'MySearchInput',
    subtitle: '统一搜索框组件，支持 surface / glass 双材质、sm / md / lg 尺寸、快捷键角标与一键清除。',
    group: 'forms',
    keywords: ['MySearchInput', 'search', 'shortcut', '搜索框', '快捷键'],
    vueCode: `<MySearchInput v-model="q" placeholder="搜索应用或命令…" shortcut="⌘K" />
<MySearchInput v-model="q" variant="glass" size="sm" placeholder="标题栏玻璃搜索框…" />`,
    htmlCode: `<label class="my-search" data-size="md">
  <input type="text" placeholder="搜索应用或命令…" />
  <kbd class="my-kbd">⌘K</kbd>
</label>`,
    props: [
      { name: 'modelValue', type: 'string', default: '—', desc: '搜索关键字' },
      { name: 'variant', type: "'surface' | 'glass'", default: "'surface'", desc: '内容区表面态或标题栏玻璃态' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: '搜索框高度与字号' },
      { name: 'shortcut', type: 'string', default: "''", desc: '右侧快捷键提示（有值输入时自动让位给清除按钮）' },
      { name: 'clearable', type: 'boolean', default: 'true', desc: '是否显示一键清除按钮' },
    ],
    events: [
      { name: 'update:modelValue', payload: '(value: string)', desc: '输入值更新' },
      { name: 'clear', payload: '()', desc: '点击清除按钮时触发' },
    ],
    slots: [{ name: 'suffix', desc: '搜索框右侧附加操作按钮' }],
  },
  {
    id: 'my-path-input',
    title: 'MyPathInput',
    subtitle: '支持防抖异步补全与键盘上下/Tab 导航的文件路径输入框，下拉浮层自动 Teleport 至 body。',
    group: 'forms',
    badge: '特色',
    keywords: ['MyPathInput', 'path', 'autocomplete', 'directory', '路径', '补全'],
    vueCode: `<MyPathInput
  v-model="dirPath"
  :fetch-suggestions="fetchPaths"
  placeholder="/home/elan/"
/>`,
    props: [
      { name: 'modelValue', type: 'string', default: '—', desc: '当前路径字符串' },
      { name: 'fetchSuggestions', type: '(q: string) => MyPathSuggestion[] | Promise<...>', default: '—', desc: '异步或同步补全回调函数' },
      { name: 'debounceMs', type: 'number', default: '150', desc: '输入防抖毫秒数' },
      { name: 'invalid', type: 'boolean', default: 'false', desc: '错误校验样式' },
    ],
    events: [
      { name: 'update:modelValue', payload: '(value: string)', desc: '路径变更' },
      { name: 'select', payload: '(item: MyPathSuggestion)', desc: '选中候选项时触发' },
    ],
  },

  // ─── Display & Feedback ───
  {
    id: 'my-feedback',
    title: 'MyBadge / MyAlert / MyProgress',
    subtitle: '语义化的状态徽章、通知横幅与进度条，覆盖 neutral / info / accent / success / warning / danger。',
    group: 'display',
    keywords: ['MyBadge', 'MyAlert', 'MyProgress', 'badge', 'alert', 'progress', '徽章', '提示', '进度条'],
    vueCode: `<MyBadge tone="success">在线</MyBadge>
<MyAlert tone="warning" title="注意">切勿在遮罩层添加 backdrop-blur。</MyAlert>
<MyProgress :value="68" tone="accent" />`,
    htmlCode: `<span class="my-badge" data-tone="success">在线</span>
<div class="my-alert" data-tone="warning">切勿在遮罩层添加 backdrop-blur。</div>
<div class="my-progress"><div class="my-progress-bar" style="width: 68%;"></div></div>`,
    props: [
      { name: 'tone (Badge)', type: "'neutral' | 'info' | 'accent' | 'success' | 'warning' | 'danger'", default: "'neutral'", desc: '徽章色调' },
      { name: 'tone (Alert)', type: "'info' | 'success' | 'warning' | 'danger'", default: "'info'", desc: '提示横幅色调' },
      { name: 'title (Alert)', type: 'string', default: "''", desc: '可选加粗标题' },
      { name: 'value / max (Progress)', type: 'number', default: '— / 100', desc: '当前值与最大值' },
      { name: 'tone (Progress)', type: "'accent' | 'success' | 'warning' | 'danger'", default: "'accent'", desc: '进度条填充色' },
    ],
  },
  {
    id: 'my-sparkline',
    title: 'MySparkline',
    subtitle: '零依赖轻量 SVG 实时面积折线图，支持双序列叠加（如网络上行/下行吞吐量）。',
    group: 'display',
    badge: '特色',
    keywords: ['MySparkline', 'chart', 'sparkline', 'svg', '折线图', '监控'],
    vueCode: `<MySparkline
  :values="[12, 24, 18, 42, 35, 60, 48, 55]"
  :secondary="[8, 12, 16, 20, 26, 22, 30, 28]"
  :height="56"
  show-grid
/>`,
    props: [
      { name: 'values', type: 'number[]', default: '—', desc: '主数据序列' },
      { name: 'secondary', type: 'number[]', default: 'undefined', desc: '可选第二数据序列' },
      { name: 'max', type: 'number', default: 'auto', desc: 'Y 轴上限，默认按峰值 * 1.12 自适应' },
      { name: 'color / secondaryColor', type: 'string', default: "'#38bdf8' / '#34d399'", desc: '线条与面积渐变颜色' },
      { name: 'height', type: 'number', default: '44', desc: '图表高度（px）' },
      { name: 'showGrid', type: 'boolean', default: 'false', desc: '是否显示中位虚线参考' },
    ],
  },
  {
    id: 'my-squircle-icon',
    title: 'MySquircleIcon',
    subtitle: 'MingYue 桌面与标题栏统一图标规范：11 种彩色光感方砖与 9 种无底色裸图标。',
    group: 'display',
    badge: '特色',
    keywords: ['MySquircleIcon', 'icon', 'tile', 'bare', 'squircle', '图标'],
    vueCode: `<MySquircleIcon surface="blue" size="md">M</MySquircleIcon>
<MySquircleIcon surface="amber" size="dock">F</MySquircleIcon>
<MySquircleIcon bare tone="cyan" size="sm">✦</MySquircleIcon>`,
    htmlCode: `<span class="my-icon-tile" data-surface="blue" style="width: 40px; height: 40px;">M</span>
<span class="my-bare-icon" data-tone="cyan">✦</span>`,
    props: [
      { name: 'surface', type: 'MyIconSurface (12种)', default: "'default'", desc: '方砖表面色：white/silver/blue/navy/cyan/violet/emerald/amber/rose/slate/obsidian' },
      { name: 'tone', type: 'MyIconTone (9种)', default: "'sky'", desc: 'bare 模式下文字/图标色' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'dock'", default: "'md'", desc: '分别对应 24/32/40/52/42px' },
      { name: 'bare', type: 'boolean', default: 'false', desc: '切换为无底色裸图标（窗口标题栏推荐）' },
      { name: 'src / alt', type: 'string', default: "''", desc: '可选图片图标 URL 与替代文本' },
    ],
  },
  {
    id: 'my-ambient-background',
    title: 'MyAmbientBackground',
    subtitle: '全局环境背景组件，内置 5 套渐变壁纸预设（Nebula / Aurora / Ocean / Sunset / Forest）与自定义图片模糊遮罩。',
    group: 'display',
    keywords: ['MyAmbientBackground', 'wallpaper', 'background', 'orb', '壁纸', '背景'],
    vueCode: `<MyAmbientBackground theme="dark" wallpaper="preset:aurora" :dots="true" />`,
    props: [
      { name: 'theme', type: "'dark' | 'light'", default: "'dark'", desc: '跟随当前解析后的主题' },
      { name: 'wallpaper', type: 'string', default: "''", desc: "预设 ID（如 'preset:aurora'）或图片 URL" },
      { name: 'blur / dim', type: 'number', default: '0 / 35', desc: '图片壁纸模糊 px 与暗化遮罩百分比' },
      { name: 'dots', type: 'boolean', default: 'true', desc: '是否叠加微弱点阵纹理' },
    ],
  },

  // ─── Overlays & Desktop ───
  {
    id: 'my-modal',
    title: 'MyModal',
    subtitle: 'Teleport 到 body 的毛玻璃对话框，遮罩层强制零 blur 以保护内部 Liquid Glass 效果。',
    group: 'overlays',
    badge: 'Teleport',
    keywords: ['MyModal', 'modal', 'dialog', '弹窗', '对话框'],
    vueCode: `<MyModal v-model:open="open" title="确认部署" width="460px">
  <p>遮罩层使用纯半透明暗底，对话框保持清晰的折射模糊。</p>
  <template #footer>
    <MyButton variant="ghost" @click="open = false">取消</MyButton>
    <MyButton variant="primary" @click="open = false">确认</MyButton>
  </template>
</MyModal>`,
    props: [
      { name: 'open', type: 'boolean', default: 'false', desc: '控制弹窗显隐' },
      { name: 'title', type: 'string', default: "''", desc: '弹窗标题' },
      { name: 'width', type: 'string', default: "'460px'", desc: '弹窗宽度（会自动与 100% 取 min）' },
      { name: 'closeOnBackdrop', type: 'boolean', default: 'true', desc: '点击遮罩层是否关闭' },
      { name: 'closeOnEsc', type: 'boolean', default: 'true', desc: '按 ESC 是否关闭' },
    ],
    events: [{ name: 'update:open', payload: '(value: boolean)', desc: '请求关闭时触发' }],
    slots: [
      { name: 'header / footer', desc: '自定义头部与底部操作栏' },
      { name: 'default', desc: '弹窗正文' },
    ],
  },
  {
    id: 'my-popover',
    title: 'MyPopover & MyMenu',
    subtitle: '自动锚定与边缘避让的 Teleport 浮层与下拉操作菜单，透明度跟随系统 --my-lg-popover-alpha。',
    group: 'overlays',
    badge: 'Teleport',
    keywords: ['MyPopover', 'MyMenu', 'popover', 'menu', 'dropdown', '浮层', '菜单', '下拉'],
    vueCode: `<MyPopover v-model:open="popOpen" placement="bottom-start">
  <template #trigger>
    <MyButton variant="secondary" size="sm">打开浮层</MyButton>
  </template>
  <div style="padding: 0.75rem; min-width: 220px;">浮层内容</div>
</MyPopover>

<MyMenu v-model:open="menuOpen" :items="items" @select="onSelect">
  <template #trigger>
    <MyButton variant="soft" size="sm">操作菜单</MyButton>
  </template>
</MyMenu>`,
    props: [
      { name: 'open', type: 'boolean', default: 'false', desc: '控制显隐' },
      { name: 'placement', type: "'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'", default: "'bottom-start'", desc: '相对触发器的展开方向' },
      { name: 'offset (Popover)', type: 'number', default: '8', desc: '与触发器的间距（px）' },
      { name: 'items (Menu)', type: 'MyMenuItem[]', default: '—', desc: '菜单项、分组 label、分隔线、快捷键与 danger 语义' },
    ],
    events: [
      { name: 'update:open', payload: '(value: boolean)', desc: '显隐状态更新' },
      { name: 'select (Menu)', payload: '(item: MyMenuItem)', desc: '点击菜单项时触发' },
    ],
  },
  {
    id: 'my-command-palette',
    title: 'MyCommandPalette',
    subtitle: '全局 ⌘K / Ctrl+K 命令面板，支持模糊搜索、键盘上下选择与 Enter 执行。',
    group: 'overlays',
    badge: 'Teleport',
    keywords: ['MyCommandPalette', 'command', 'palette', 'spotlight', 'ctrl+k', '命令面板', '搜索'],
    vueCode: `<MyCommandPalette
  v-model:open="cmdOpen"
  :items="commands"
  placeholder="搜索文档页面或执行操作…"
  @select="onCommand"
/>`,
    props: [
      { name: 'open', type: 'boolean', default: 'false', desc: '控制面板显隐' },
      { name: 'items', type: 'MyCommandItem[]', default: '—', desc: '包含 id、title、subtitle、badge、keywords' },
      { name: 'placeholder', type: 'string', default: "'Search commands or apps…'", desc: '搜索占位文案' },
      { name: 'emptyText', type: 'string', default: "'No matching results'", desc: '无匹配结果提示' },
      { name: 'hotkey', type: 'boolean', default: 'true', desc: '自动监听 Cmd/Ctrl + K' },
    ],
    events: [
      { name: 'update:open', payload: '(value: boolean)', desc: '显隐状态变更' },
      { name: 'select', payload: '(item: MyCommandItem)', desc: '选择命令项' },
    ],
    slots: [{ name: 'item-icon', desc: '作用域插槽 { item } 自定义左侧图标' }],
  },
  {
    id: 'my-dock',
    title: 'MyDock',
    subtitle: '底部悬浮液态玻璃 Dock，支持自动隐藏热区、角标、运行指示点、分割线与溢出菜单。',
    group: 'overlays',
    badge: '特色',
    keywords: ['MyDock', 'dock', 'launcher', 'autohide', 'overflow', '程序坞'],
    vueCode: `<MyDock
  :items="dockItems"
  :auto-hide="false"
  :max-visible="5"
  @select="onDockSelect"
/>`,
    props: [
      { name: 'items', type: 'MyDockItem[]', default: '—', desc: 'id、title、active、badge、background、util、dividerAfter' },
      { name: 'autoHide', type: 'boolean', default: 'false', desc: '自动收起至底部并保留展开热区条' },
      { name: 'maxVisible', type: 'number', default: '0', desc: '超出数量自动折叠进“更多”毛玻璃菜单（0 为不折叠）' },
    ],
    events: [{ name: 'select', payload: '(item: MyDockItem)', desc: '点击 Dock 图标时触发' }],
    slots: [
      { name: 'item-icon', desc: '自定义图标内容 { item }' },
      { name: 'trailing', desc: 'Dock 尾部附加内容' },
    ],
  },
  {
    id: 'my-toast',
    title: 'MyToastContainer & useToast',
    subtitle: '全局轻量通知队列，在应用根节点挂载一次 <MyToastContainer /> 即可随处调用 useToast()。',
    group: 'overlays',
    badge: 'Teleport',
    keywords: ['MyToastContainer', 'useToast', 'toast', 'notification', '通知', '提示'],
    vueCode: `// App.vue 根节点
<MyToastContainer />

// 任意组件内
const toast = useToast()
toast.success('已保存更改')
toast.info('正在同步配置…')
toast.warning('即将达到上限')
toast.error('网络请求失败')`,
    events: [],
    props: [
      { name: 'toast.show(msg, tone, duration?)', type: 'function', default: '2800ms', desc: '通用通知方法，tone 可选 info/success/warning/danger' },
      { name: 'toast.success / info / warning / error', type: 'function', default: '—', desc: '快捷语义通知方法' },
    ],
  },
]

export function getDocPage(id: string): DocPageMeta {
  return DOC_PAGES.find((p) => p.id === id) ?? DOC_PAGES[0]!
}
