<template>
  <div class="pg-bg" :style="{ background: wallpaperCss }" aria-hidden="true" />
  <div class="pg-orb pg-orb-1" aria-hidden="true" />
  <div class="pg-orb pg-orb-2" aria-hidden="true" />
  <div class="pg-orb pg-orb-3" aria-hidden="true" />

  <div class="pg-viewport">
    <!-- Top Floating Liquid Glass Header Bar -->
    <header class="pg-topbar">
      <MyGlass pill class="pg-topbar-left">
        <MyButton
          variant="ghost"
          size="icon-sm"
          :title="leftCollapsed ? '展开导航栏' : '收起导航栏'"
          :aria-label="leftCollapsed ? '展开导航栏' : '收起导航栏'"
          @click="toggleLeftSidebar"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 3v18" /></svg>
        </MyButton>
        <span class="my-icon-tile pg-brand-tile" data-surface="blue" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></svg>
        </span>
        <span class="pg-brand-name">MingYue UI</span>
        <MyBadge tone="accent">Vue 3 · v0.1</MyBadge>
      </MyGlass>

      <div class="pg-topbar-center">
        <MySearchInput
          v-model="query"
          variant="glass"
          placeholder="搜索组件或试着输入关键字…"
          shortcut="⌘K"
          clear-label="清空"
        />
      </div>

      <MyGlass pill class="pg-topbar-right">
        <a href="./html/" class="my-btn" data-variant="ghost" data-size="sm" title="对比纯 HTML 零框架 Demo">
          HTML Demo
        </a>
        <span class="my-divider" />
        <MyButton
          variant="ghost"
          size="icon-sm"
          title="切换明暗主题"
          aria-label="切换明暗主题"
          @click="setTheme(resolvedTheme === 'light' ? 'dark' : 'light')"
        >
          <svg v-if="resolvedTheme === 'dark'" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></svg>
          <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></svg>
        </MyButton>
        <MyButton
          variant="ghost"
          size="icon-sm"
          :title="rightCollapsed ? '显示光学检查器' : '隐藏光学检查器'"
          :aria-label="rightCollapsed ? '显示光学检查器' : '隐藏光学检查器'"
          @click="rightCollapsed = !rightCollapsed"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="7" height="7" x="3" y="3" rx="1" /><rect width="7" height="7" x="3" y="14" rx="1" /><path d="M14 4h7M14 9h7M14 15h7M14 20h7" /></svg>
        </MyButton>
      </MyGlass>
    </header>

    <!-- Main Frosted Workspace Shell with Collapsible Left & Right Sidebars -->
    <div class="my-window-shell pg-shell">
      <div class="my-window-glass-bg" aria-hidden="true" />
      <MySplitLayout class="pg-split">
        <!-- Left Collapsible Navigation Sidebar (Desktop collapse + Mobile drawer) -->
        <template #left>
          <MySidebar
            v-model:collapsed="leftCollapsed"
            v-model:mobile-open="mobileNavOpen"
            side="left"
            width="220px"
            :drawer="isMobile"
          >
            <div class="pg-rail-inner">
              <div class="pg-rail-section-label">Phase 2A 组件</div>
              <button
                v-for="item in navItems"
                :key="item.id"
                type="button"
                class="my-nav-item"
                :data-active="activeSection === item.id ? 'true' : 'false'"
                @click="selectSection(item.id)"
              >
                <span class="my-bare-icon" :data-tone="item.tone" aria-hidden="true">●</span>
                <span>{{ item.label }}</span>
              </button>

              <div class="pg-rail-footer">
                <MyBadge :tone="refractionSupported ? 'success' : 'warning'">
                  {{ refractionSupported ? 'SVG 折射已启用' : 'CSS Blur 回退' }}
                </MyBadge>
              </div>
            </div>
          </MySidebar>
        </template>

        <!-- Center Scrollable Content -->
        <main class="pg-main">
          <div class="pg-main-header">
            <div>
              <h1 class="pg-title">{{ currentNav.label }}</h1>
            </div>
            <MyCapsule class="pg-capsule-bar">
              <MyButton variant="ghost" size="icon-sm" title="发成功提示" @click="toast.success('已触发 MyToast 成功通知')">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2"><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></svg>
              </MyButton>
              <span class="my-divider" />
              <MyButton variant="ghost" size="icon-sm" title="打开弹窗" @click="modalOpen = true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M3 9h18" /></svg>
              </MyButton>
              <MyButton
                variant="ghost"
                size="icon-sm"
                :title="rightCollapsed ? '展开右侧栏' : '收起右侧栏'"
                @click="rightCollapsed = !rightCollapsed"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M15 3v18" /></svg>
              </MyButton>
            </MyCapsule>
          </div>

          <section v-if="activeSection === 'overview' || activeSection === 'buttons'" class="pg-stack">
            <MyPanel class="pg-card pg-stack">
              <div class="pg-card-title">MyButton &amp; MyCapsule</div>
              <div class="pg-row">
                <MyButton variant="primary" @click="toast.success('Primary 点击')">Primary</MyButton>
                <MyButton variant="secondary">Secondary</MyButton>
                <MyButton variant="soft">Soft Accent</MyButton>
                <MyButton variant="ghost">Ghost</MyButton>
                <MyButton variant="danger">Danger</MyButton>
                <MyButton variant="danger-solid">Danger Solid</MyButton>
                <MyButton variant="primary" :loading="true">保存中</MyButton>
              </div>
              <div class="pg-row" style="justify-content: space-between;">
                <MySegmented v-model="segValue" :options="segOptions" />
                <div class="pg-row">
                  <MyChip
                    v-for="chip in chipOptions"
                    :key="chip"
                    :active="activeChip === chip"
                    @click="activeChip = chip"
                  >
                    {{ chip }}
                  </MyChip>
                </div>
              </div>
            </MyPanel>

            <MyPanel class="pg-card pg-stack">
              <div class="pg-card-title">MyAlert、MyProgress &amp; MyBadge</div>
              <div class="pg-grid-2">
                <MyAlert tone="info" title="组件源自 MingYue">全部 Vue 组件直接复用 @mingyue-ui/core，无 Tailwind 依赖。</MyAlert>
                <MyAlert tone="success" title="零嵌套模糊">Modal / Popover / Menu 均自动 Teleport 至 body。</MyAlert>
              </div>
              <div class="pg-grid-2">
                <MyPanel sub class="pg-subcard pg-stack-sm">
                  <div class="pg-label"><span>CPU 负载</span><span>38%</span></div>
                  <MyProgress :value="38" />
                  <div class="pg-label"><span>磁盘水位</span><span>82%</span></div>
                  <MyProgress :value="82" tone="warning" />
                </MyPanel>
                <MyPanel sub class="pg-subcard pg-stack-sm">
                  <div class="pg-label"><span>状态徽章</span></div>
                  <div class="pg-row">
                    <MyBadge tone="info">Info</MyBadge>
                    <MyBadge tone="accent">Accent</MyBadge>
                    <MyBadge tone="success">Running</MyBadge>
                    <MyBadge tone="warning">Approval</MyBadge>
                    <MyBadge tone="danger">Stopped</MyBadge>
                  </div>
                </MyPanel>
              </div>
            </MyPanel>
          </section>

          <section v-if="activeSection === 'overview' || activeSection === 'forms'" class="pg-stack">
            <MyPanel class="pg-card pg-stack">
              <div class="pg-card-title">表单控件（双向绑定 v-model）</div>
              <div class="pg-grid-2">
                <MyPanel sub class="pg-subcard pg-stack-sm">
                  <div class="pg-label"><span>MyInput &amp; 校验态</span></div>
                  <MyInput v-model="textVal" placeholder="输入项目名称…" />
                  <MyInput v-model="badPath" :invalid="true" />
                  <MySelect v-model="modeVal" :options="modeOptions" />
                </MyPanel>
                <MyPanel sub class="pg-subcard pg-stack-sm">
                  <div class="pg-label"><span>MyTextarea / MyCheckbox / MySwitch</span></div>
                  <MyTextarea v-model="noteVal" :rows="2" placeholder="输入备注…" />
                  <MyCheckbox v-model="optRefr" label="启用 Chromium 折射" />
                  <MySwitch v-model="optAutoHide" label="全屏自动隐藏 Dock" />
                </MyPanel>
              </div>
            </MyPanel>
          </section>

          <section v-if="activeSection === 'overview' || activeSection === 'overlays'" class="pg-stack">
            <MyPanel class="pg-card pg-stack">
              <div class="pg-card-title">Teleport 浮层：MyModal / MyPopover / MyMenu / MyToast</div>
              <div class="pg-row">
                <MyButton variant="primary" @click="modalOpen = true">打开 MyModal</MyButton>

                <MyPopover v-model:open="popoverOpen" placement="bottom-start">
                  <template #trigger>
                    <MyButton variant="secondary">打开 MyPopover</MyButton>
                  </template>
                  <div style="padding: 0.875rem; max-width: 240px;">
                    <div style="font-weight: 600; font-size: 0.8125rem; margin-bottom: 0.25rem;">Teleport 独立浮层</div>
                    <div style="font-size: 0.75rem; color: var(--my-fg-muted); line-height: 1.5;">
                      自动挂载到 <code>body</code> 并根据触发按钮位置贴边防溢出，保留完整毛玻璃通透感。
                    </div>
                  </div>
                </MyPopover>

                <MyMenu v-model:open="menuOpen" :items="menuItems" @select="onMenuSelect">
                  <template #trigger>
                    <MyButton variant="secondary">操作菜单 (MyMenu)</MyButton>
                  </template>
                </MyMenu>

                <MyButton variant="soft" @click="toast.warning('任务 #12 等待人工审批')">发送 Warning Toast</MyButton>
              </div>
            </MyPanel>
          </section>

          <section v-if="activeSection === 'overview' || activeSection === 'sidebar'" class="pg-stack">
            <MyPanel class="pg-card pg-stack">
              <div class="pg-card-title">可折叠分栏与数据表</div>
              <div class="pg-row">
                <MyButton variant="secondary" size="sm" @click="toggleLeftSidebar">
                  {{ leftCollapsed ? '展开左侧导航' : '折叠左侧导航' }}
                </MyButton>
                <MyButton variant="secondary" size="sm" @click="rightCollapsed = !rightCollapsed">
                  {{ rightCollapsed ? '展开右侧摘要/检查器' : '折叠右侧摘要/检查器' }}
                </MyButton>
              </div>
              <div class="my-table-wrap">
                <table class="my-table">
                  <thead>
                    <tr>
                      <th style="width: 2.25rem;"></th>
                      <th>组件</th>
                      <th>来源</th>
                      <th>状态</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="row in filteredRows" :key="row.name" :data-selected="row.selected ? 'true' : undefined">
                      <td><MyCheckbox v-model="row.selected" /></td>
                      <td><code>{{ row.name }}</code></td>
                      <td style="color: var(--my-fg-muted);">{{ row.source }}</td>
                      <td><MyBadge :tone="row.tone">{{ row.status }}</MyBadge></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </MyPanel>
          </section>
        </main>

        <!-- Right Collapsible Inspector Sidebar (Desktop) -->
        <template #right>
          <MySidebar v-model:collapsed="rightCollapsed" side="right" width="268px">
            <div class="pg-rail-inner pg-stack">
              <div class="pg-card-title" style="margin-bottom: 0;">实时光学与主题</div>

              <div>
                <div class="pg-label"><span>明暗模式</span></div>
                <MySegmented
                  :model-value="resolvedTheme"
                  :options="[
                    { value: 'dark', label: '深色' },
                    { value: 'light', label: '浅色' },
                  ]"
                  @update:model-value="(v) => setTheme(v as 'dark' | 'light')"
                />
              </div>

              <div>
                <div class="pg-label"><span>主题色</span><span class="pg-mono">{{ accent }}</span></div>
                <div class="pg-swatches">
                  <button
                    v-for="p in ACCENT_PALETTES"
                    :key="p.id"
                    type="button"
                    class="pg-swatch"
                    :title="p.label"
                    :data-active="p.id === accent ? 'true' : 'false'"
                    :style="{ background: p.swatch }"
                    @click="setAccent(p.id)"
                  />
                </div>
              </div>

              <div>
                <div class="pg-label"><span>壁纸预设</span></div>
                <div class="pg-row">
                  <MyChip
                    v-for="w in WALLPAPER_PRESETS"
                    :key="w.id"
                    :active="wallpaperId === w.id"
                    @click="wallpaperId = w.id"
                  >
                    {{ w.label }}
                  </MyChip>
                </div>
              </div>

              <div class="pg-stack-sm">
                <div class="pg-label"><span>模糊度 (Blur)</span><span class="pg-mono">{{ glass.blur }}px</span></div>
                <MyRange v-model="glass.blur" :min="0" :max="24" @update:model-value="syncGlass" />

                <div class="pg-label"><span>不透明度 (Opacity)</span><span class="pg-mono">{{ glass.opacity }}%</span></div>
                <MyRange v-model="glass.opacity" :min="0" :max="60" @update:model-value="syncGlass" />

                <div class="pg-label"><span>透镜折射 (Refraction)</span><span class="pg-mono">{{ glass.refraction }}px</span></div>
                <MyRange v-model="glass.refraction" :min="0" :max="44" @update:model-value="syncGlass" />

                <div class="pg-label"><span>色散强度 (Chroma)</span><span class="pg-mono">{{ glass.chroma }}%</span></div>
                <MyRange v-model="glass.chroma" :min="0" :max="100" @update:model-value="syncGlass" />
              </div>

              <MyButton variant="secondary" size="sm" @click="resetGlass">恢复默认光学参数</MyButton>
            </div>
          </MySidebar>
        </template>
      </MySplitLayout>
    </div>
  </div>

  <!-- Teleported Modal & Toast Container -->
  <MyModal v-model:open="modalOpen" title="MyModal · 无嵌套模糊示例">
    <p style="margin: 0; font-size: 0.8125rem; line-height: 1.6; color: var(--my-fg-muted);">
      此弹窗自动通过 <code>&lt;Teleport to="body"&gt;</code> 挂载在最外层，外层 <code>.my-modal-backdrop</code> 严禁模糊，内部液态玻璃面板保留完整实时折射。
    </p>
    <template #footer>
      <MyButton variant="secondary" size="sm" @click="modalOpen = false">取消</MyButton>
      <MyButton variant="primary" size="sm" @click="confirmModal">确认</MyButton>
    </template>
  </MyModal>

  <MyToastContainer />
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import {
  ACCENT_PALETTES,
  DEFAULT_LIQUID_GLASS,
  WALLPAPER_PRESETS,
  applyAccent,
  applyGlassVars,
  applyTheme,
  getWallpaperPreset,
  initTheme,
  isChromiumRefractionSupported,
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
  MyPopover,
  MyProgress,
  MyRange,
  MySearchInput,
  MySegmented,
  MySelect,
  MySidebar,
  MySplitLayout,
  MySwitch,
  MyTextarea,
  MyToastContainer,
  useToast,
  type AccentColor,
  type MyMenuItem,
  type ResolvedTheme,
} from '@mingyue-ui/vue'

const toast = useToast()
const initial = initTheme({ defaultMode: 'dark', defaultAccent: 'blue' })
const resolvedTheme = ref<ResolvedTheme>(initial.resolved)
const accent = ref<AccentColor>(initial.accent)
const wallpaperId = ref('preset:aurora')
const glass = reactive({ ...initial.glass })
const refractionSupported = isChromiumRefractionSupported()

const query = ref('')
const activeSection = ref('overview')
const leftCollapsed = ref(false)
const rightCollapsed = ref(false)
const mobileNavOpen = ref(false)
const isMobile = ref(false)

const segValue = ref('overview')
const segOptions = [
  { value: 'overview', label: '概览', badge: 2 },
  { value: 'tasks', label: '全部任务' },
  { value: 'settings', label: '设置' },
]
const chipOptions = ['全部', '核心应用', 'AI 工具']
const activeChip = ref('全部')

const textVal = ref('')
const badPath = ref('/invalid/path')
const noteVal = ref('')
const modeVal = ref('approval')
const modeOptions = [
  { value: 'approval', label: 'Approval（审批模式）' },
  { value: 'unattended', label: 'Unattended（无人值守）' },
]
const optRefr = ref(true)
const optAutoHide = ref(true)

const modalOpen = ref(false)
const popoverOpen = ref(false)
const menuOpen = ref(false)

const menuItems: MyMenuItem[] = [
  { id: 'sec', sectionLabel: '任务操作' },
  { id: 'diff', label: '查看改动', shortcut: 'D' },
  { id: 'dir', label: '打开目录', shortcut: 'O' },
  { id: 'div', divider: true },
  { id: 'delete', label: '删除任务', shortcut: '⌫', tone: 'danger' },
]

const navItems = [
  { id: 'overview', label: '总览预览', tone: 'violet' },
  { id: 'buttons', label: '按钮与状态', tone: 'sky' },
  { id: 'forms', label: '表单控件', tone: 'emerald' },
  { id: 'overlays', label: '弹窗与浮层', tone: 'amber' },
  { id: 'sidebar', label: '侧栏与表格', tone: 'cyan' },
]

const componentRows = reactive([
  { name: 'MySplitLayout / MySidebar', source: 'MingYue 工作台双栏', status: 'Ready', tone: 'success' as const, selected: true },
  { name: 'MySearchInput', source: 'MingYue SearchInput.vue', status: 'Ready', tone: 'success' as const, selected: false },
  { name: 'MyModal / MyPopover / MyMenu', source: 'Teleport 防嵌套模糊', status: 'Ready', tone: 'success' as const, selected: false },
  { name: 'MyRange', source: '无边框滑块原语', status: 'Ready', tone: 'accent' as const, selected: false },
  { name: 'MyDock / MyWindowModal', source: 'Phase 2B 待抽取', status: 'Planned', tone: 'info' as const, selected: false },
])

const currentNav = computed(() => navItems.find((i) => i.id === activeSection.value) ?? navItems[0]!)

const filteredRows = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return componentRows
  return componentRows.filter(
    (r) => r.name.toLowerCase().includes(q) || r.source.toLowerCase().includes(q),
  )
})

const wallpaperCss = computed(() => {
  const preset = getWallpaperPreset(wallpaperId.value) ?? WALLPAPER_PRESETS[0]!
  return resolvedTheme.value === 'light' ? preset.lightBg : preset.darkBg
})

function setTheme(mode: 'dark' | 'light') {
  resolvedTheme.value = applyTheme(mode)
  applyAccent(accent.value, resolvedTheme.value)
}

function setAccent(next: AccentColor) {
  accent.value = next
  applyAccent(next, resolvedTheme.value)
}

function syncGlass() {
  const applied = applyGlassVars({ ...glass })
  Object.assign(glass, applied)
}

function resetGlass() {
  Object.assign(glass, applyGlassVars({ ...DEFAULT_LIQUID_GLASS }))
}

function toggleLeftSidebar() {
  if (isMobile.value) {
    mobileNavOpen.value = !mobileNavOpen.value
  } else {
    leftCollapsed.value = !leftCollapsed.value
  }
}

function selectSection(id: string) {
  activeSection.value = id
  if (isMobile.value) mobileNavOpen.value = false
}

function onMenuSelect(item: MyMenuItem) {
  toast.push(`已选择菜单项：${item.label}`, item.tone === 'danger' ? 'danger' : 'info')
}

function confirmModal() {
  modalOpen.value = false
  toast.success('已确认弹窗操作')
}

function updateViewport() {
  isMobile.value = window.innerWidth < 860
  if (isMobile.value) rightCollapsed.value = true
}

onMounted(() => {
  updateViewport()
  window.addEventListener('resize', updateViewport)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateViewport)
})
</script>

<style scoped>
.pg-bg {
  position: fixed;
  inset: 0;
  z-index: -2;
  transition: background 0.35s ease;
}
.pg-orb {
  position: fixed;
  border-radius: 9999px;
  filter: blur(22px);
  opacity: 0.52;
  pointer-events: none;
  z-index: -1;
}
.pg-orb-1 {
  width: 340px; height: 340px; top: 4%; left: 8%;
  background: radial-gradient(circle, #38bdf8 0%, #6366f1 65%, transparent 100%);
}
.pg-orb-2 {
  width: 380px; height: 380px; bottom: 4%; right: 6%;
  background: radial-gradient(circle, #ec4899 0%, #8b5cf6 65%, transparent 100%);
}
.pg-orb-3 {
  width: 260px; height: 260px; top: 42%; right: 26%;
  background: radial-gradient(circle, #10b981 0%, #06b6d4 65%, transparent 100%);
}
:global(html.light) .pg-orb { opacity: 0.38; }

.pg-viewport {
  height: 100vh;
  padding: 0.875rem 1rem 1rem;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.pg-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-shrink: 0;
}
.pg-topbar-left,
.pg-topbar-right {
  height: 40px;
  padding: 0 0.5rem;
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  flex-shrink: 0;
}
.pg-topbar-center {
  flex: 1;
  max-width: 380px;
  min-width: 0;
}
@media (max-width: 720px) {
  .pg-topbar-center { display: none; }
}
.pg-brand-tile {
  width: 1.625rem;
  height: 1.625rem;
}
.pg-brand-name {
  font-size: 0.875rem;
  font-weight: 700;
  white-space: nowrap;
}
.pg-shell {
  flex: 1;
  min-height: 0;
  border-radius: 1.25rem;
  overflow: hidden;
  display: flex;
}
.pg-split {
  position: relative;
  z-index: 2;
  flex: 1;
  min-height: 0;
}
.pg-rail-inner {
  padding: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  height: 100%;
  overflow-y: auto;
  box-sizing: border-box;
}
.pg-rail-section-label {
  padding: 0.25rem 0.5rem 0.375rem;
  font-size: 0.6875rem;
  font-weight: 600;
  color: var(--my-fg-subtle);
}
.pg-rail-footer {
  margin-top: auto;
  padding-top: 0.75rem;
}
.pg-main {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 1rem 1.25rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.pg-main-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}
.pg-title {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 650;
}
.pg-capsule-bar {
  height: 36px;
  padding: 0 0.25rem;
}
.pg-stack { display: flex; flex-direction: column; gap: 1rem; }
.pg-stack-sm { display: flex; flex-direction: column; gap: 0.5rem; }
.pg-card { padding: 1.125rem; }
.pg-subcard { padding: 0.875rem; }
.pg-card-title { font-size: 0.875rem; font-weight: 600; }
.pg-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.75rem;
  color: var(--my-fg-muted);
  margin-bottom: 0.3rem;
}
.pg-mono { font-family: var(--my-font-mono); }
.pg-row { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; }
.pg-grid-2 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 0.75rem;
}
.pg-swatches { display: flex; flex-wrap: wrap; gap: 0.45rem; }
.pg-swatch {
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 9999px;
  border: 2px solid transparent;
  cursor: pointer;
  transition: transform 0.14s ease;
}
.pg-swatch:hover { transform: scale(1.1); }
.pg-swatch[data-active="true"] {
  border-color: #ffffff;
  box-shadow: 0 0 0 2px var(--my-accent-top);
}
</style>
