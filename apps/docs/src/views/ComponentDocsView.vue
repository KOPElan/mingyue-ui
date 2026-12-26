<template>
  <div style="display: flex; flex-direction: column; gap: 1.25rem;">
    <DocDemoCard
      :title="`${meta.title} 实时预览`"
      :description="meta.subtitle"
      :vue-code="meta.vueCode"
      :html-code="meta.htmlCode"
    >
      <!-- MyGlass -->
      <template v-if="isGlassDemo">
        <div class="docs-preview-row">
          <MyGlass pill hover style="padding: 0.5rem 1rem; display: inline-flex; align-items: center; gap: 0.625rem;">
            <span style="font-size: 0.85rem; font-weight: 500;">悬浮液态玻璃条</span>
            <MyButton variant="primary" size="xs" @click="toast.success('触发了玻璃条按钮')">点击</MyButton>
          </MyGlass>
          <MyGlass popover style="padding: 0.625rem 1rem; border-radius: 1rem; font-size: 0.8125rem;">
            popover 高透浮层材质
          </MyGlass>
        </div>
      </template>

      <!-- MyCapsule -->
      <template v-else-if="meta.id === 'my-capsule'">
        <div class="docs-preview-row">
          <MyCapsule>
            <MyButton variant="ghost" size="sm">列表</MyButton>
            <MyButton variant="ghost" size="sm">网格</MyButton>
            <MyButton variant="primary" size="sm">新建</MyButton>
          </MyCapsule>
          <MyCapsule>
            <MyButton variant="ghost" size="icon-sm" title="刷新" @click="toast.info('已刷新')">↻</MyButton>
            <MyButton variant="ghost" size="icon-sm" title="更多">⋯</MyButton>
          </MyCapsule>
        </div>
      </template>

      <!-- MyPanel -->
      <template v-else-if="meta.id === 'my-panel'">
        <MyPanel style="padding: 1rem;">
          <div style="font-weight: 600; font-size: 0.875rem;">主工作区面板 (.my-panel)</div>
          <p style="margin: 0.375rem 0 0.75rem; font-size: 0.8125rem; color: var(--my-fg-muted);">
            适合承载表格、表单、长文档内容，低透明低干扰。
          </p>
          <MyPanel sub style="padding: 0.75rem 0.875rem; font-size: 0.8125rem;">
            次级内嵌面板 (.my-subpanel)
          </MyPanel>
        </MyPanel>
      </template>

      <!-- MySplitLayout & MySidebar -->
      <template v-else-if="meta.id === 'my-sidebar'">
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          <MyButton variant="secondary" size="xs" @click="demoLeftCollapsed = !demoLeftCollapsed">
            {{ demoLeftCollapsed ? '展开左侧栏' : '折叠左侧栏' }}
          </MyButton>
          <MyButton variant="secondary" size="xs" @click="demoRightCollapsed = !demoRightCollapsed">
            {{ demoRightCollapsed ? '展开右侧栏' : '折叠右侧栏' }}
          </MyButton>
        </div>
        <MySplitLayout style="min-height: 160px; border-radius: 0.875rem; border: 1px solid var(--my-canvas-border); overflow: hidden; background: var(--my-canvas-bg);">
          <template #left>
            <MySidebar v-model:collapsed="demoLeftCollapsed" side="left" width="160px">
              <div style="padding: 0.75rem; font-size: 0.78rem; color: var(--my-fg-muted);">左侧导航区</div>
            </MySidebar>
          </template>
          <div style="padding: 1rem; font-size: 0.8125rem;">
            <strong>主内容区 (.my-split-main)</strong>
            <p style="margin: 0.375rem 0 0; color: var(--my-fg-muted);">
              折叠状态由 <code>v-model:collapsed</code> 驱动，两侧平滑过渡。
            </p>
          </div>
          <template #right>
            <MySidebar v-model:collapsed="demoRightCollapsed" side="right" width="170px">
              <div style="padding: 0.75rem; font-size: 0.78rem; color: var(--my-fg-muted);">右侧检查器</div>
            </MySidebar>
          </template>
        </MySplitLayout>
      </template>

      <!-- MyWindowModal / MyAppShell / HeaderPortal -->
      <template v-else-if="meta.id === 'my-window-modal'">
        <div class="docs-preview-row">
          <MyButton variant="primary" size="sm" @click="windowDemoOpen = true">
            打开应用窗口（含 HeaderPortal）
          </MyButton>
          <MyButton variant="soft" size="sm" @click="windowDemoMax = !windowDemoMax">
            默认最大化：{{ windowDemoMax ? '开' : '关' }}
          </MyButton>
        </div>
        <MyWindowModal
          v-model:open="windowDemoOpen"
          v-model:maximized="windowDemoMax"
          title="文件管理器示例"
          @fullscreen="toast.info('已触发 @fullscreen 事件')"
        >
          <template #icon>
            <MySquircleIcon bare tone="amber" size="xs">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />
              </svg>
            </MySquircleIcon>
          </template>
          <WindowPortalDemo />
        </MyWindowModal>
      </template>

      <!-- MyButton -->
      <template v-else-if="meta.id === 'my-button'">
        <div class="docs-preview-row">
          <MyButton variant="primary" @click="toast.success('Primary 点击')">Primary</MyButton>
          <MyButton variant="secondary">Secondary</MyButton>
          <MyButton variant="soft">Soft</MyButton>
          <MyButton variant="ghost">Ghost</MyButton>
          <MyButton variant="danger">Danger</MyButton>
          <MyButton variant="danger-solid">Danger Solid</MyButton>
        </div>
        <div class="docs-preview-row">
          <MyButton variant="primary" size="xs">XS</MyButton>
          <MyButton variant="primary" size="sm">SM</MyButton>
          <MyButton variant="primary" size="md">MD</MyButton>
          <MyButton variant="primary" size="lg">LG</MyButton>
          <MyButton variant="primary" size="sm" :loading="true">Loading</MyButton>
          <MyButton variant="secondary" size="sm" disabled>Disabled</MyButton>
        </div>
      </template>

      <!-- MySegmented & MyChip -->
      <template v-else-if="meta.id === 'my-segmented'">
        <div class="docs-preview-row">
          <MySegmented v-model="segVal" :options="segOptions" />
        </div>
        <div class="docs-preview-row">
          <MyChip v-for="c in chipItems" :key="c" :active="activeChip === c" @click="activeChip = c">
            {{ c }}
          </MyChip>
        </div>
      </template>

      <!-- MyInput / Textarea / Select -->
      <template v-else-if="meta.id === 'my-input'">
        <div class="docs-grid-2">
          <MyInput v-model="demoText" placeholder="请输入服务名称…" />
          <MyInput v-model="demoBadText" :invalid="true" placeholder="校验失败态" />
          <MySelect v-model="demoSelect" :options="selectOptions" />
          <MyInput model-value="只读/禁用值" disabled />
        </div>
        <MyTextarea v-model="demoTextarea" :rows="2" placeholder="输入多行描述…" />
      </template>

      <!-- MyRange -->
      <template v-else-if="meta.id === 'my-range'">
        <div style="display: flex; flex-direction: column; gap: 0.75rem; max-width: 380px;">
          <div style="display: flex; justify-content: space-between; font-size: 0.8125rem;">
            <span>模拟数值</span>
            <code>{{ demoRange }}%</code>
          </div>
          <MyRange v-model="demoRange" :min="0" :max="100" />
        </div>
      </template>

      <!-- MyCheckbox & MySwitch -->
      <template v-else-if="meta.id === 'my-toggle'">
        <div class="docs-preview-row" style="gap: 1.5rem;">
          <MyCheckbox v-model="demoCheck" label="启用 Chromium SVG 折射" />
          <MySwitch v-model="demoSwitch" label="全屏时自动隐藏 Dock" />
        </div>
      </template>

      <!-- MySearchInput -->
      <template v-else-if="meta.id === 'my-search-input'">
        <div class="docs-grid-2">
          <MySearchInput v-model="demoSearch" size="sm" placeholder="内容区 sm 搜索框…" />
          <MySearchInput v-model="demoSearch" size="md" shortcut="⌘K" placeholder="内容区 md 搜索框…" />
        </div>
        <div style="max-width: 420px;">
          <MySearchInput v-model="demoSearch" variant="glass" size="lg" placeholder="玻璃态 lg 搜索框…" />
        </div>
      </template>

      <!-- MyPathInput -->
      <template v-else-if="meta.id === 'my-path-input'">
        <div style="max-width: 460px; display: flex; flex-direction: column; gap: 0.5rem;">
          <MyPathInput
            v-model="demoPath"
            :fetch-suggestions="fetchDemoPaths"
            placeholder="/home/elan/"
            @select="(item) => toast.info(`已选中：${item.path}`)"
          />
          <span style="font-size: 0.75rem; color: var(--my-fg-muted);">
            聚焦后支持上下箭头、Tab / Enter 自动补全目录路径，点击输入 <code>/</code> 即可体验。
          </span>
        </div>
      </template>

      <!-- MyBadge / MyAlert / MyProgress -->
      <template v-else-if="meta.id === 'my-feedback'">
        <div class="docs-preview-row">
          <MyBadge tone="neutral">Neutral</MyBadge>
          <MyBadge tone="info">Info</MyBadge>
          <MyBadge tone="accent">Accent</MyBadge>
          <MyBadge tone="success">Success</MyBadge>
          <MyBadge tone="warning">Warning</MyBadge>
          <MyBadge tone="danger">Danger</MyBadge>
        </div>
        <div class="docs-grid-2">
          <MyAlert tone="info" title="提示">系统运行正常。</MyAlert>
          <MyAlert tone="success" title="成功">已部署到测试服。</MyAlert>
        </div>
        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
          <MyProgress :value="38" tone="accent" />
          <MyProgress :value="72" tone="success" />
          <MyProgress :value="88" tone="warning" />
        </div>
      </template>

      <!-- MySparkline -->
      <template v-else-if="meta.id === 'my-sparkline'">
        <MyPanel style="padding: 1rem;">
          <div style="display: flex; justify-content: space-between; font-size: 0.78rem; margin-bottom: 0.5rem;">
            <span style="font-weight: 600;">实时网络吞吐量</span>
            <span style="color: var(--my-fg-muted);">↓ 42 MB/s · ↑ 18 MB/s</span>
          </div>
          <MySparkline
            :values="[12, 24, 18, 42, 35, 62, 48, 55, 38, 66]"
            :secondary="[6, 12, 14, 18, 22, 16, 28, 24, 20, 30]"
            :height="68"
            show-grid
          />
        </MyPanel>
      </template>

      <!-- MySquircleIcon -->
      <template v-else-if="meta.id === 'my-squircle-icon'">
        <div class="docs-preview-row">
          <MySquircleIcon surface="blue" size="lg">M</MySquircleIcon>
          <MySquircleIcon surface="amber" size="dock">F</MySquircleIcon>
          <MySquircleIcon surface="violet" size="md">A</MySquircleIcon>
          <MySquircleIcon surface="emerald" size="sm">S</MySquircleIcon>
          <MySquircleIcon surface="rose" size="xs">R</MySquircleIcon>
          <MySquircleIcon bare tone="cyan" size="md">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v8M8 12h8" />
            </svg>
          </MySquircleIcon>
        </div>
      </template>

      <!-- MyAmbientBackground -->
      <template v-else-if="meta.id === 'my-ambient-background'">
        <div style="font-size: 0.8125rem; color: var(--my-fg-muted);">
          点击下方预设即可实时切换整个文档网站的全局背景：
        </div>
        <div class="docs-preview-row">
          <MyChip
            v-for="p in WALLPAPER_PRESETS"
            :key="p.id || 'nebula'"
            :active="currentWallpaper === p.id"
            @click="$emit('update-wallpaper', p.id)"
          >
            {{ p.label }}
          </MyChip>
        </div>
      </template>

      <!-- MyModal -->
      <template v-else-if="meta.id === 'my-modal'">
        <MyButton variant="primary" size="sm" @click="modalOpen = true">打开毛玻璃弹窗</MyButton>
        <MyModal v-model:open="modalOpen" title="确认发布文档站">
          <p style="margin: 0; font-size: 0.875rem; color: var(--my-fg-muted); line-height: 1.6;">
            遮罩层为纯半透明暗底（零 blur），弹窗主体使用真实 <code>.my-glass-popover</code> 折射模糊。
          </p>
          <template #footer>
            <MyButton variant="ghost" size="sm" @click="modalOpen = false">取消</MyButton>
            <MyButton variant="primary" size="sm" @click="confirmModal">确认发布</MyButton>
          </template>
        </MyModal>
      </template>

      <!-- MyPopover & MyMenu -->
      <template v-else-if="meta.id === 'my-popover'">
        <div class="docs-preview-row">
          <MyPopover v-model:open="popoverOpen" placement="bottom-start">
            <template #trigger>
              <MyButton variant="secondary" size="sm">打开 Popover</MyButton>
            </template>
            <div style="padding: 0.875rem; min-width: 220px; display: flex; flex-direction: column; gap: 0.5rem;">
              <strong style="font-size: 0.84rem;">毛玻璃浮层</strong>
              <span style="font-size: 0.78rem; color: var(--my-fg-muted);">
                透明度跟随右侧检查器中的「不透明度」滑块实时变化。
              </span>
            </div>
          </MyPopover>

          <MyMenu
            v-model:open="menuOpen"
            :items="demoMenuItems"
            @select="(item) => toast.info(`选择菜单项：${item.label}`)"
          >
            <template #trigger>
              <MyButton variant="soft" size="sm">打开操作菜单</MyButton>
            </template>
          </MyMenu>
        </div>
      </template>

      <!-- MyCommandPalette -->
      <template v-else-if="meta.id === 'my-command-palette'">
        <div class="docs-preview-row">
          <MyButton variant="primary" size="sm" @click="$emit('open-command')">
            呼出全局命令面板 (⌘K / Ctrl+K)
          </MyButton>
        </div>
      </template>

      <!-- MyDock -->
      <template v-else-if="meta.id === 'my-dock'">
        <div class="docs-preview-row">
          <MyBadge tone="success">当前页面已自动挂载底部实时 Dock</MyBadge>
          <MySwitch
            :model-value="dockAutoHide"
            label="自动隐藏（移至屏幕底部热区展开）"
            @update:model-value="(v) => $emit('update-dock-auto-hide', v)"
          />
        </div>
      </template>

      <!-- MyToastContainer & useToast -->
      <template v-else-if="meta.id === 'my-toast'">
        <div class="docs-preview-row">
          <MyButton variant="soft" size="sm" @click="toast.info('正在同步文档索引…')">Info</MyButton>
          <MyButton variant="primary" size="sm" @click="toast.success('保存成功！')">Success</MyButton>
          <MyButton variant="secondary" size="sm" @click="toast.warning('请注意模糊嵌套规则')">Warning</MyButton>
          <MyButton variant="danger" size="sm" @click="toast.error('连接超时，请重试')">Error</MyButton>
        </div>
      </template>
    </DocDemoCard>

    <DocApiTable :props="meta.props" :events="meta.events" :slots="meta.slots" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  MyAlert,
  MyBadge,
  MyButton,
  MyCapsule,
  MyCheckbox,
  MyChip,
  MyGlass,
  MyInput,
  MyMenu,
  MyModal,
  MyPanel,
  MyPathInput,
  MyPopover,
  MyProgress,
  MyRange,
  MySearchInput,
  MySegmented,
  MySelect,
  MySidebar,
  MySparkline,
  MySplitLayout,
  MySquircleIcon,
  MySwitch,
  MyTextarea,
  MyWindowModal,
  WALLPAPER_PRESETS,
  useToast,
  type MyMenuItem,
  type MyPathSuggestion,
} from '@mingyue-ui/vue'
import type { DocPageMeta } from '../data/docPages'
import DocApiTable from '../components/DocApiTable.vue'
import DocDemoCard from '../components/DocDemoCard.vue'
import WindowPortalDemo from '../components/WindowPortalDemo.vue'

const props = defineProps<{
  meta: DocPageMeta
  currentWallpaper: string
  dockAutoHide: boolean
}>()

const isGlassDemo = computed(() => props.meta.id === 'my-glass')

defineEmits<{
  'update-wallpaper': [id: string]
  'update-dock-auto-hide': [val: boolean]
  'open-command': []
}>()

const toast = useToast()

// Interactive demo states
const demoLeftCollapsed = ref(false)
const demoRightCollapsed = ref(false)
const windowDemoOpen = ref(false)
const windowDemoMax = ref(false)

const segVal = ref('overview')
const segOptions = [
  { value: 'overview', label: '概览' },
  { value: 'tasks', label: '任务', badge: 4 },
  { value: 'logs', label: '日志' },
]

const chipItems = ['全部', '表面材质', '布局与窗口', '表单输入']
const activeChip = ref('全部')

const demoText = ref('')
const demoBadText = ref('invalid-value')
const demoSelect = ref('dev')
const selectOptions = [
  { value: 'dev', label: '开发环境' },
  { value: 'staging', label: '测试服 (192.168.100.200)' },
  { value: 'prod', label: '生产环境' },
]
const demoTextarea = ref('')
const demoRange = ref(64)
const demoCheck = ref(true)
const demoSwitch = ref(true)
const demoSearch = ref('')
const demoPath = ref('/home/elan/')

const modalOpen = ref(false)
const popoverOpen = ref(false)
const menuOpen = ref(false)

const demoMenuItems: MyMenuItem[] = [
  { id: 'lbl', sectionLabel: '常用操作' },
  { id: 'rename', label: '重命名', shortcut: 'F2' },
  { id: 'copy', label: '复制路径', shortcut: '⌘C' },
  { id: 'div', divider: true },
  { id: 'delete', label: '删除项目', tone: 'danger', shortcut: '⌫' },
]

function confirmModal() {
  modalOpen.value = false
  toast.success('已确认操作')
}

const DEMO_FS: MyPathSuggestion[] = [
  { label: 'packages', path: '/home/elan/packages', isDir: true, hint: '目录' },
  { label: 'apps', path: '/home/elan/apps', isDir: true, hint: '目录' },
  { label: 'mingyue-ui', path: '/home/elan/mingyue-ui', isDir: true, hint: '目录' },
  { label: 'README.md', path: '/home/elan/README.md', isDir: false, hint: '3.2 KB' },
  { label: 'docker-compose.yml', path: '/home/elan/docker-compose.yml', isDir: false, hint: '1.1 KB' },
]

function fetchDemoPaths(query: string): MyPathSuggestion[] {
  const q = query.trim().toLowerCase()
  if (!q) return DEMO_FS
  return DEMO_FS.filter((item) => item.path.toLowerCase().includes(q) || item.label.toLowerCase().includes(q))
}
</script>
