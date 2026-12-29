<template>
  <MyAmbientBackground :theme="resolvedTheme" :wallpaper="wallpaperId" />

  <div class="pg-viewport" :style="{ paddingBottom: dockAutoHide ? '1rem' : '5.25rem' }">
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
        <span class="mingyue-mark" style="--mark-size: 26px" aria-hidden="true"></span>
        <span class="pg-brand-name">MingYue UI</span>
        <MyBadge tone="accent">Vue 3 · v{{ version }}</MyBadge>
      </MyGlass>

      <div class="pg-topbar-center">
        <MySearchInput
          v-model="query"
          variant="glass"
          placeholder="搜索组件或按 Ctrl+K 打开命令面板…"
          shortcut="⌘K"
          clear-label="清空"
          @focus="onHeaderSearchFocus"
        />
      </div>

      <MyGlass pill class="pg-topbar-right">
        <a class="my-btn" data-variant="ghost" data-size="icon-sm" :title="otherLanguage.title" :aria-label="otherLanguage.title"
          :lang="otherLanguage.lang" :hreflang="otherLanguage.lang" :href="otherLanguage.path">{{ otherLanguage.label }}</a>
        <MyButton variant="ghost" size="sm" @click="paletteOpen = true">⌘K</MyButton>
        <a :href="english ? '../../html/en/' : '../html/'" class="my-btn" data-variant="ghost" data-size="sm" title="对比纯 HTML 零框架 Demo">
          HTML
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

    <!-- Main Frosted Workspace Shell -->
    <div class="my-window-shell pg-shell">
      <div class="my-window-glass-bg" aria-hidden="true" />
      <MySplitLayout class="pg-split">
        <!-- Left Collapsible Navigation Sidebar -->
        <template #left>
          <MySidebar
            v-model:collapsed="leftCollapsed"
            v-model:mobile-open="mobileNavOpen"
            side="left"
            width="220px"
            :drawer="isMobile"
          >
            <div class="pg-rail-inner">
              <div class="pg-rail-section-label">MingYue UI · 31 组件</div>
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
            <h1 class="pg-title">{{ currentNav.label }}</h1>
            <MyCapsule class="pg-capsule-bar">
              <MyButton variant="ghost" size="icon-sm" title="打开应用悬浮窗" @click="windowModalOpen = true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M3 9h18" /></svg>
              </MyButton>
              <MyButton variant="ghost" size="icon-sm" title="命令面板 (Ctrl+K)" @click="paletteOpen = true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
              </MyButton>
              <span class="my-divider" />
              <MyButton variant="ghost" size="icon-sm" title="发成功提示" @click="toast.success('已触发 MyToast 成功通知')">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2"><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></svg>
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

          <!-- Phase 2B: Signature Desktop & Workbench Components -->
          <section v-if="activeSection === 'overview' || activeSection === 'signature'" class="pg-stack">
            <MyPanel class="pg-card pg-stack">
              <div class="pg-card-title">Phase 2B · MingYue 标志性组件</div>
              <div class="pg-row">
                <MyButton variant="primary" @click="windowModalOpen = true">打开 MyWindowModal（含 HeaderPortal）</MyButton>
                <MyButton variant="soft" @click="paletteOpen = true">打开命令面板 (Ctrl+K)</MyButton>
                <MyButton variant="secondary" @click="refreshSparkline">刷新折线图数据</MyButton>
              </div>

              <div class="pg-grid-2">
                <MyPanel sub class="pg-subcard pg-stack-sm">
                  <div class="pg-label"><span>MySparkline 双序列实时曲线</span><span class="pg-mono">RX / TX</span></div>
                  <MySparkline
                    :values="sparkRx"
                    :secondary="sparkTx"
                    color="#38bdf8"
                    secondary-color="#34d399"
                    :height="54"
                    show-grid
                  />
                </MyPanel>

                <MyPanel sub class="pg-subcard pg-stack-sm">
                  <div class="pg-label"><span>MyPathInput 路径自动补全（↑↓ / Tab / Enter）</span></div>
                  <MyPathInput
                    v-model="pathVal"
                    placeholder="输入 / 试试自动补全…"
                    :fetch-suggestions="mockFetchPaths"
                  />
                  <div style="font-size: 0.7rem; color: var(--my-fg-subtle);">
                    模拟目录：<code>/home/elan/projects/</code>、<code>/srv/apps/</code>、<code>/etc/mingyue/</code>
                  </div>
                </MyPanel>
              </div>

              <div>
                <div class="pg-label"><span>MySquircleIcon 表面色板（iOS 22.5% 圆角）</span></div>
                <div class="pg-row">
                  <MySquircleIcon v-for="s in iconSurfaces" :key="s" :surface="s" size="md">
                    <span style="font-size: 0.65rem; font-weight: 700;">{{ s.slice(0, 3) }}</span>
                  </MySquircleIcon>
                </div>
              </div>
            </MyPanel>
          </section>

          <section v-if="activeSection === 'overview' || activeSection === 'buttons'" class="pg-stack">
            <MyPanel class="pg-card pg-stack">
              <div class="pg-card-title">MyButton、MySegmented &amp; MyChip</div>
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
          </section>

          <section v-if="activeSection === 'overview' || activeSection === 'forms'" class="pg-stack">
            <MyPanel class="pg-card pg-stack">
              <div class="pg-card-title">表单控件（v-model）</div>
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
                  <MySwitch v-model="dockAutoHide" label="Dock 自动隐藏" />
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

          <!-- Phase 3: AI-Native Guardrail Suite -->
          <section v-if="activeSection === 'overview' || activeSection === 'ai'" class="pg-stack">
            <MyPanel class="pg-card pg-stack">
              <div class="pg-main-header">
                <div class="pg-card-title">Phase 3 · AI 友好套件（@mingyue-ui/ai）</div>
                <div class="pg-row">
                  <a :href="(english ? '../../' : '../') + 'llms.txt'" target="_blank" class="my-btn" data-variant="soft" data-size="sm">llms.txt</a>
                  <a :href="(english ? '../../' : '../') + 'manifest.json'" target="_blank" class="my-btn" data-variant="secondary" data-size="sm">manifest.json</a>
                </div>
              </div>
              <pre class="keep-light-text" style="margin: 0; padding: 0.75rem 1rem; border-radius: var(--my-radius-md); font-family: var(--my-font-mono); font-size: 0.75rem; overflow-x: auto;">npx @mingyue-ui/ai init --target agents
npx @mingyue-ui/ai check src/</pre>
              <div class="pg-row">
                <MyChip
                  v-for="preset in aiPresets"
                  :key="preset.id"
                  :active="aiPresetId === preset.id"
                  @click="selectAiPreset(preset.id)"
                >
                  {{ preset.label }}
                </MyChip>
              </div>
              <MyTextarea v-model="aiCode" :rows="5" style="font-family: var(--my-font-mono); font-size: 0.75rem;" />
              <div class="pg-stack-sm">
                <MyAlert v-if="aiDiagnostics.length === 0" tone="success" title="校验通过（0 错误，0 警告）">
                  代码符合 MingYue UI 四层光学材质与 Chromium 合成器规范。
                </MyAlert>
                <MyAlert
                  v-for="(diag, idx) in aiDiagnostics"
                  :key="`${diag.ruleId}-${diag.line}-${idx}`"
                  :tone="diag.severity === 'error' ? 'danger' : 'warning'"
                  :title="`${diag.severity.toUpperCase()} [${diag.ruleId}] 第 ${diag.line} 行`"
                >
                  <div>{{ diag.message }}</div>
                  <div style="opacity: 0.85; margin-top: 0.2rem;">建议：{{ diag.fix }}</div>
                </MyAlert>
              </div>
            </MyPanel>
          </section>

          <section v-if="activeSection === 'overview' || activeSection === 'sidebar'" class="pg-stack">
            <MyPanel class="pg-card pg-stack">
              <div class="pg-card-title">组件清单（全部源自 MingYue）</div>
              <div class="my-table-wrap">
                <table class="my-table">
                  <thead>
                    <tr>
                      <th style="width: 2.25rem;"></th>
                      <th>组件</th>
                      <th>来源</th>
                      <th>阶段</th>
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

        <!-- Right Collapsible Inspector Sidebar -->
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

              <div class="pg-stack-sm">
                <MySwitch v-model="dockAutoHide" label="Dock 自动隐藏" />
                <MySwitch v-model="dockOverflowMode" label="Dock 溢出折叠预览" />
              </div>

              <MyButton variant="secondary" size="sm" @click="resetGlass">恢复默认光学参数</MyButton>
            </div>
          </MySidebar>
        </template>
      </MySplitLayout>
    </div>
  </div>

  <!-- Live Floating Liquid Glass Spring Dock -->
  <MyDock
    :items="dockItems"
    :auto-hide="dockAutoHide"
    :max-visible="dockOverflowMode ? 5 : 0"
    @select="onDockSelect"
  >
    <template #item-icon="{ item }">
      <span v-html="item.svg" style="display: inline-flex;" />
    </template>
  </MyDock>

  <!-- Floating App Window Modal (with HeaderPortal + useAppHeader) -->
  <MyWindowModal
    v-model:open="windowModalOpen"
    v-model:maximized="windowMaximized"
    title="文件管理器示例窗"
    @fullscreen="onWindowFullscreen"
  >
    <template #icon>
      <MySquircleIcon bare tone="amber">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" /></svg>
      </MySquircleIcon>
    </template>
    <WindowContentDemo />
  </MyWindowModal>

  <!-- Command Palette (Ctrl+K) -->
  <MyCommandPalette
    v-model:open="paletteOpen"
    :items="commandItems"
    placeholder="搜索页面、组件或主题指令…"
    empty-text="没有匹配项"
    @select="onCommandSelect"
  />

  <!-- Standard Modal -->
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
import { english, otherLanguage } from '../../i18n/site'
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { version } from '../package.json'
import { checkSource } from '@mingyue-ui/ai/checker'
import {
  ACCENT_PALETTES,
  DEFAULT_LIQUID_GLASS,
  WALLPAPER_PRESETS,
  applyAccent,
  applyGlassVars,
  applyTheme,
  initTheme,
  isChromiumRefractionSupported,
  MyAlert,
  MyAmbientBackground,
  MyBadge,
  MyButton,
  MyCapsule,
  MyCheckbox,
  MyChip,
  MyCommandPalette,
  MyDock,
  MyGlass,
  MyInput,
  MyMenu,
  MyModal,
  MyPanel,
  MyPathInput,
  MyPopover,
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
  MyToastContainer,
  MyWindowModal,
  useToast,
  type AccentColor,
  type MyCommandItem,
  type MyDockItem,
  type MyIconSurface,
  type MyMenuItem,
  type MyPathSuggestion,
  type ResolvedTheme,
} from '@mingyue-ui/vue'
import WindowContentDemo from './WindowContentDemo.vue'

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
const dockAutoHide = ref(false)
const dockOverflowMode = ref(false)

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
const pathVal = ref('/home/elan/')
const modeVal = ref('approval')
const modeOptions = [
  { value: 'approval', label: 'Approval（审批模式）' },
  { value: 'unattended', label: 'Unattended（无人值守）' },
]
const optRefr = ref(true)

const modalOpen = ref(false)
const windowModalOpen = ref(false)
const windowMaximized = ref(false)
const paletteOpen = ref(false)
const popoverOpen = ref(false)
const menuOpen = ref(false)

const sparkRx = ref([12, 24, 18, 36, 48, 30, 56, 42, 68, 52, 46, 62])
const sparkTx = ref([8, 12, 16, 14, 22, 18, 28, 20, 34, 24, 22, 30])

const iconSurfaces: MyIconSurface[] = [
  'default',
  'white',
  'silver',
  'blue',
  'navy',
  'cyan',
  'violet',
  'emerald',
  'amber',
  'rose',
  'obsidian',
]

const mockFs = [
  { path: '/home/elan/projects', isDir: true, hint: 'dir' },
  { path: '/home/elan/projects/mingyue', isDir: true, hint: 'repo' },
  { path: '/home/elan/projects/mingyue-ui', isDir: true, hint: 'repo' },
  { path: '/srv/apps', isDir: true, hint: 'dir' },
  { path: '/srv/apps/docker', isDir: true, hint: 'apps' },
  { path: '/srv/apps/store', isDir: true, hint: 'store' },
  { path: '/etc/mingyue', isDir: true, hint: 'config' },
  { path: '/etc/mingyue/config.yaml', isDir: false, hint: 'file' },
]

function mockFetchPaths(raw: string): MyPathSuggestion[] {
  const q = raw.trim().toLowerCase()
  const matches = !q ? mockFs : mockFs.filter((i) => i.path.toLowerCase().includes(q))
  return matches.map((i) => ({ label: i.path, path: i.path, isDir: i.isDir, hint: i.hint }))
}

const menuItems: MyMenuItem[] = [
  { id: 'sec', sectionLabel: '任务操作' },
  { id: 'diff', label: '查看改动', shortcut: 'D' },
  { id: 'dir', label: '打开目录', shortcut: 'O' },
  { id: 'div', divider: true },
  { id: 'delete', label: '删除任务', shortcut: '⌫', tone: 'danger' },
]

const navItems = [
  { id: 'overview', label: '总览预览', tone: 'violet' },
  { id: 'signature', label: '桌面与高阶 (2B)', tone: 'amber' },
  { id: 'ai', label: 'AI 友好套件 (3)', tone: 'teal' },
  { id: 'buttons', label: '按钮与状态', tone: 'sky' },
  { id: 'forms', label: '表单控件', tone: 'emerald' },
  { id: 'overlays', label: '弹窗与浮层', tone: 'rose' },
  { id: 'sidebar', label: '组件清单', tone: 'cyan' },
]

const aiPresets = [
  {
    id: 'backdrop',
    label: '反例：遮罩加模糊',
    file: 'BadModal.vue',
    code: `<template>\n  <div class="my-modal-backdrop backdrop-blur-md">\n    <MyGlass popover>Dialog</MyGlass>\n  </div>\n</template>`,
  },
  {
    id: 'scroll',
    label: '反例：滚动内嵌套玻璃',
    file: 'BadList.vue',
    code: `<template>\n  <div class="overflow-y-auto">\n    <MyGlass pill>Toolbar</MyGlass>\n  </div>\n</template>`,
  },
  {
    id: 'webkit',
    label: '反例：漏写 webkit 前缀',
    file: 'bad.css',
    code: `.custom-card {\n  backdrop-filter: blur(12px);\n}`,
  },
  {
    id: 'clean',
    label: '正例：合规代码',
    file: 'CleanView.vue',
    code: `<template>\n  <div class="overflow-y-auto">\n    <MyCapsule>Toolbar</MyCapsule>\n    <Teleport to="body">\n      <MyModal :open="true">OK</MyModal>\n    </Teleport>\n  </div>\n</template>`,
  },
]
const aiPresetId = ref('backdrop')
const aiFile = ref(aiPresets[0]!.file)
const aiCode = ref(aiPresets[0]!.code)
const aiDiagnostics = computed(() => checkSource(aiFile.value, aiCode.value))

function selectAiPreset(id: string) {
  const found = aiPresets.find((p) => p.id === id)
  if (!found) return
  aiPresetId.value = found.id
  aiFile.value = found.file
  aiCode.value = found.code
}

const componentRows = reactive([
  { name: 'MyDock', source: 'MingYue PortalDock.vue', status: '2B Ready', tone: 'success' as const, selected: true },
  { name: 'MyWindowModal / MyAppShell', source: 'MingYue 弹窗与全屏壳层', status: '2B Ready', tone: 'success' as const, selected: false },
  { name: 'MyHeaderPortal / useAppHeader', source: 'MingYue 标题栏插槽', status: '2B Ready', tone: 'success' as const, selected: false },
  { name: 'MyCommandPalette', source: 'MingYue Ctrl+K 面板', status: '2B Ready', tone: 'success' as const, selected: false },
  { name: 'MyPathInput', source: 'MingYue 路径补全', status: '2B Ready', tone: 'success' as const, selected: false },
  { name: 'MyAmbientBackground', source: 'MingYue 动态壁纸', status: '2B Ready', tone: 'success' as const, selected: false },
  { name: 'MySparkline / MySquircleIcon', source: 'MingYue 折线图与圆角图标', status: '2B Ready', tone: 'success' as const, selected: false },
  { name: 'MySplitLayout / MySidebar', source: 'MingYue 双栏与折叠侧栏', status: '2A Ready', tone: 'accent' as const, selected: false },
  { name: 'MySearchInput / MyRange / Modal', source: 'MingYue 基础控件与浮层', status: '2A Ready', tone: 'accent' as const, selected: false },
])

interface DemoDockItem extends MyDockItem {
  svg: string
}

const dockItems = computed<DemoDockItem[]>(() => [
  {
    id: 'home',
    title: '总览预览',
    util: true,
    active: activeSection.value === 'overview',
    dividerAfter: true,
    svg: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
  },
  {
    id: 'window',
    title: '文件窗 (WindowModal)',
    background: 'linear-gradient(145deg,#fb923c,#f97316)',
    active: windowModalOpen.value,
    svg: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/></svg>',
  },
  {
    id: 'palette',
    title: '命令面板 (⌘K)',
    background: 'linear-gradient(145deg,#38bdf8,#2563eb)',
    active: paletteOpen.value,
    svg: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  },
  {
    id: 'signature',
    title: '高阶组件 (2B)',
    background: 'linear-gradient(145deg,#a78bfa,#7c3aed)',
    active: activeSection.value === 'signature',
    badge: '2B',
    svg: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l1.9 5.8h6.1l-4.9 3.6 1.9 5.8-5-3.6-5 3.6 1.9-5.8-4.9-3.6h6.1z"/></svg>',
  },
  {
    id: 'forms',
    title: '表单控件',
    background: 'linear-gradient(145deg,#2dd4bf,#0891b2)',
    active: activeSection.value === 'forms',
    svg: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 12h8M8 8h5M8 16h6"/></svg>',
  },
  {
    id: 'overlays',
    title: '弹窗与浮层',
    background: 'linear-gradient(145deg,#fb7185,#e11d48)',
    active: activeSection.value === 'overlays',
    svg: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="10" x="5" y="7" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
  },
  {
    id: 'theme',
    title: '切换明暗主题',
    background: 'linear-gradient(145deg,#475569,#1e293b)',
    svg: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
  },
])

const commandItems = computed<MyCommandItem[]>(() => [
  { id: 'win', title: '打开 MyWindowModal', subtitle: '带 HeaderPortal 居中搜索与自动刷新按钮', badge: '2B' },
  { id: 'theme', title: resolvedTheme.value === 'light' ? '切换为深色主题' : '切换为浅色主题', subtitle: '同步更新玻璃折射与壁纸', badge: 'Theme' },
  { id: 'dock-hide', title: dockAutoHide.value ? '关闭 Dock 自动隐藏' : '开启 Dock 自动隐藏', subtitle: '测试底部边缘悬停唤醒', badge: 'Dock' },
  ...navItems.map((n) => ({ id: `nav:${n.id}`, title: `跳转到：${n.label}`, badge: 'Section' })),
])

const currentNav = computed(() => navItems.find((i) => i.id === activeSection.value) ?? navItems[0]!)

const filteredRows = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return componentRows
  return componentRows.filter(
    (r) => r.name.toLowerCase().includes(q) || r.source.toLowerCase().includes(q),
  )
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
  Object.assign(glass, applyGlassVars({ ...glass }))
}

function resetGlass() {
  Object.assign(glass, applyGlassVars({ ...DEFAULT_LIQUID_GLASS }))
}

function refreshSparkline() {
  sparkRx.value = sparkRx.value.map(() => Math.round(12 + Math.random() * 68))
  sparkTx.value = sparkTx.value.map(() => Math.round(6 + Math.random() * 40))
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

function onDockSelect(item: MyDockItem) {
  if (item.id === 'window') {
    windowModalOpen.value = true
  } else if (item.id === 'palette') {
    paletteOpen.value = true
  } else if (item.id === 'theme') {
    setTheme(resolvedTheme.value === 'light' ? 'dark' : 'light')
  } else if (item.id === 'home') {
    selectSection('overview')
  } else {
    selectSection(item.id)
  }
}

function onCommandSelect(item: MyCommandItem) {
  if (item.id === 'win') {
    windowModalOpen.value = true
  } else if (item.id === 'theme') {
    setTheme(resolvedTheme.value === 'light' ? 'dark' : 'light')
  } else if (item.id === 'dock-hide') {
    dockAutoHide.value = !dockAutoHide.value
  } else if (item.id.startsWith('nav:')) {
    selectSection(item.id.slice(4))
  }
}

function onHeaderSearchFocus() {
  // Keep normal typing; users open CommandPalette via Ctrl+K or button
}

function onWindowFullscreen() {
  windowModalOpen.value = false
  toast.info('已触发 fullscreen 事件（业务侧可在此跳转至 MyAppShell 独立全屏页）')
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
.pg-viewport {
  position: relative;
  z-index: 1;
  height: 100vh;
  padding: 0.875rem 1rem 5.25rem;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  transition: padding-bottom 0.2s ease;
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
  .pg-topbar { flex-wrap: wrap; row-gap: 0.5rem; }
  .pg-topbar-right { margin-inline-start: auto; }
}
@media (max-width: 560px) {
  .pg-topbar-left .my-badge { display: none; }
  .pg-topbar { gap: 0.5rem; }
  .pg-topbar-left, .pg-topbar-right { gap: 0.125rem; padding-inline: 0.25rem; }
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
