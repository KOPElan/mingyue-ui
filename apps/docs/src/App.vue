<template>
  <div class="docs-root">
    <!-- Ambient Background + Soft Refraction Orbs (matching Demo) -->
    <MyAmbientBackground :theme="resolvedTheme" :wallpaper="wallpaper" :dots="true" />
    <div class="docs-orb docs-orb-1" aria-hidden="true" />
    <div class="docs-orb docs-orb-2" aria-hidden="true" />
    <div class="docs-orb docs-orb-3" aria-hidden="true" />

    <!-- Signature Sticky Floating Liquid Glass Pill Header -->
    <header class="docs-header">
      <MyGlass pill class="docs-header-pill">
        <div style="display: inline-flex; align-items: center; gap: 0.5rem; min-width: 0;">
          <MyButton
            variant="ghost"
            size="icon-sm"
            class="docs-mobile-only"
            aria-label="打开导航"
            @click="mobileNavOpen = !mobileNavOpen"
          >
            <Menu :size="17" />
          </MyButton>
          <MyButton
            v-if="leftCollapsed"
            variant="ghost"
            size="icon-sm"
            class="docs-desktop-only"
            title="展开导航栏"
            aria-label="展开导航栏"
            @click="leftCollapsed = false"
          >
            <PanelLeftOpen :size="16" />
          </MyButton>
          <button type="button" class="docs-brand" @click="navigate('quickstart')">
            <MySquircleIcon surface="blue" size="xs">
              <Sparkles :size="14" />
            </MySquircleIcon>
            <span class="docs-brand-name">MingYue UI</span>
            <MyBadge tone="accent" class="docs-desktop-only">v0.2.0</MyBadge>
          </button>
        </div>

        <nav class="docs-header-nav docs-desktop-only" aria-label="主导航">
          <button
            type="button"
            class="docs-header-link"
            data-active="true"
            @click="navigate('quickstart')"
          >
            <BookOpen :size="14" />
            <span>组件文档</span>
          </button>
          <a class="docs-header-link" href="./playground/" target="_blank" rel="noopener">
            <Play :size="14" />
            <span>Vue Playground</span>
          </a>
          <a class="docs-header-link" href="./html/" target="_blank" rel="noopener">
            <FileCode2 :size="14" />
            <span>纯 HTML Demo</span>
          </a>
          <a class="docs-header-link" href="./llms.txt" target="_blank" rel="noopener">
            <FileText :size="14" />
            <span>llms.txt</span>
          </a>
        </nav>

        <div class="docs-header-actions">
          <button
            type="button"
            class="docs-search-trigger docs-desktop-only"
            @click="cmdOpen = true"
          >
            <span style="display: inline-flex; align-items: center; gap: 0.4rem;">
              <Search :size="13" />
              <span>搜索组件…</span>
            </span>
            <kbd class="my-kbd">⌘K</kbd>
          </button>
          <MyButton
            variant="ghost"
            size="icon-sm"
            class="docs-mobile-only"
            aria-label="搜索"
            @click="cmdOpen = true"
          >
            <Search :size="16" />
          </MyButton>
          <span class="my-divider docs-desktop-only" />
          <MyTooltip :content="resolvedTheme === 'dark' ? '切换为浅色主题' : '切换为深色主题'" placement="bottom">
            <MyButton
              variant="ghost"
              size="icon-sm"
              :aria-label="resolvedTheme === 'dark' ? '切换浅色' : '切换深色'"
              @click="toggleTheme"
            >
              <Sun v-if="resolvedTheme === 'dark'" :size="16" />
              <Moon v-else :size="16" />
            </MyButton>
          </MyTooltip>
          <MyTooltip :content="inspectorOpenState ? '隐藏主题与光学检查器' : '展开主题与光学检查器'" placement="bottom">
            <MyButton
              variant="soft"
              size="icon-sm"
              :aria-label="inspectorOpenState ? '隐藏主题与光学检查器' : '展开主题与光学检查器'"
              @click="toggleInspector"
            >
              <SlidersHorizontal :size="15" />
            </MyButton>
          </MyTooltip>
        </div>
      </MyGlass>
    </header>

    <!-- Mobile drawer scrim (strictly ZERO blur) -->
    <div
      v-if="isMobile && (mobileNavOpen || mobileInspectorOpen)"
      class="docs-drawer-scrim"
      @click="closeDrawers"
    />

    <!-- MingYue Unified Workspace Shell -->
    <div class="docs-shell-wrap">
      <div class="my-panel docs-workspace">
        <!-- Integrated Left Sidebar Rail -->
        <aside
          class="docs-rail"
          :data-collapsed="leftCollapsed ? 'true' : 'false'"
          :data-drawer="isMobile ? 'true' : 'false'"
          :data-open="mobileNavOpen ? 'true' : 'false'"
        >
          <div class="docs-rail-sticky">
            <div class="docs-rail-head docs-desktop-only">
              <span style="font-size: 0.72rem; font-weight: 600; color: var(--my-fg-subtle);">组件目录</span>
              <MyButton
                variant="ghost"
                size="icon-xs"
                title="收起导航栏"
                aria-label="收起导航栏"
                @click="leftCollapsed = true"
              >
                <PanelLeftClose :size="14" />
              </MyButton>
            </div>

            <div v-for="group in DOC_GROUPS" :key="group.id" class="docs-nav-group">
              <div class="docs-nav-group-label">{{ group.label }}</div>
              <button
                v-for="page in pagesByGroup(group.id)"
                :key="page.id"
                type="button"
                class="docs-nav-btn"
                :data-active="activePageId === page.id ? 'true' : 'false'"
                @click="navigate(page.id)"
              >
                <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                  {{ page.title }}
                </span>
                <MyBadge
                  v-if="page.badge"
                  :tone="page.badge === '特色' ? 'accent' : page.badge === 'AI' ? 'info' : 'neutral'"
                  style="font-size: 0.625rem; padding: 0.1rem 0.35rem; flex-shrink: 0;"
                >
                  {{ page.badge }}
                </MyBadge>
              </button>
            </div>

            <div class="docs-rail-footer">
              <MyBadge :tone="refractionSupported ? 'success' : 'warning'">
                {{ refractionSupported ? 'SVG 折射已启用' : 'CSS Blur 回退' }}
              </MyBadge>
            </div>
          </div>
        </aside>

        <!-- Continuous Flat Content Stream -->
        <main class="docs-main">
          <div class="docs-article">
            <header class="docs-page-header">
              <div class="docs-page-eyebrow">{{ currentGroupLabel }}</div>
              <div class="docs-page-title-row">
                <h1 class="docs-page-title">{{ currentPage.title }}</h1>
                <MyBadge v-if="currentPage.badge" tone="accent">{{ currentPage.badge }}</MyBadge>
              </div>
              <p class="my-lead">{{ currentPage.subtitle }}</p>
              <div v-if="currentPage.vueNames?.length || currentPage.cssClasses?.length" class="docs-meta-strip">
                <button
                  v-for="name in currentPage.vueNames"
                  :key="name"
                  type="button"
                  class="docs-meta-pill"
                  title="点击复制组件名"
                  @click="copyIdentifier(name)"
                >
                  <span>&lt;{{ name }} /&gt;</span>
                </button>
                <button
                  v-for="cls in currentPage.cssClasses"
                  :key="cls"
                  type="button"
                  class="docs-meta-pill"
                  title="点击复制类名"
                  @click="copyIdentifier(cls)"
                >
                  <span>{{ cls }}</span>
                </button>
              </div>
            </header>

            <GuidePages
              v-if="currentPage.group === 'guide'"
              :page-id="activePageId"
              @navigate="navigate"
            />

            <ComponentDocsView
              v-else
              :meta="currentPage"
              :current-wallpaper="wallpaper"
              :dock-auto-hide="dockAutoHide"
              @update-wallpaper="(id) => (wallpaper = id)"
              @update-dock-auto-hide="(val) => (dockAutoHide = val)"
              @open-command="cmdOpen = true"
            />

            <nav class="docs-pager" aria-label="翻页">
              <button
                v-if="prevPage"
                type="button"
                class="docs-pager-btn"
                style="text-align: left;"
                @click="navigate(prevPage.id)"
              >
                <span style="font-size: 0.72rem; color: var(--my-fg-subtle);">← 上一篇</span>
                <span style="font-size: 0.875rem; font-weight: 600;">{{ prevPage.title }}</span>
              </button>
              <div v-else />
              <button
                v-if="nextPage"
                type="button"
                class="docs-pager-btn"
                style="text-align: right; align-items: flex-end;"
                @click="navigate(nextPage.id)"
              >
                <span style="font-size: 0.72rem; color: var(--my-fg-subtle);">下一篇 →</span>
                <span style="font-size: 0.875rem; font-weight: 600;">{{ nextPage.title }}</span>
              </button>
            </nav>
          </div>
        </main>

        <!-- Integrated Right Collapsible Inspector Rail -->
        <aside
          v-if="isMobile || !inspectorCollapsed"
          class="docs-inspector"
          :data-drawer="isMobile ? 'true' : 'false'"
          :data-open="mobileInspectorOpen ? 'true' : 'false'"
        >
          <div class="docs-rail-sticky" style="gap: 1.125rem; padding: 1.125rem;">
            <div style="display: flex; align-items: center; justify-content: space-between;">
              <strong style="font-size: 0.875rem;">主题与光学检查器</strong>
              <MyButton variant="ghost" size="xs" @click="resetOptical">重置</MyButton>
            </div>

            <div>
              <div style="font-size: 0.75rem; color: var(--my-fg-muted); margin-bottom: 0.375rem;">外观模式</div>
              <MySegmented
                :model-value="resolvedTheme"
                :options="[
                  { value: 'dark', label: '深色' },
                  { value: 'light', label: '浅色' },
                ]"
                @update:model-value="setThemeMode"
              />
            </div>

            <div>
              <div style="font-size: 0.75rem; color: var(--my-fg-muted); margin-bottom: 0.375rem;">强调色（8 套）</div>
              <div class="docs-swatch-grid">
                <button
                  v-for="p in ACCENT_PALETTES"
                  :key="p.id"
                  type="button"
                  class="docs-swatch"
                  :data-active="accent === p.id ? 'true' : 'false'"
                  :style="{ background: p.swatch }"
                  :title="p.label"
                  :aria-label="p.label"
                  @click="setAccent(p.id)"
                />
              </div>
            </div>

            <div>
              <div style="font-size: 0.75rem; color: var(--my-fg-muted); margin-bottom: 0.375rem;">背景预设（5 套）</div>
              <div style="display: flex; flex-wrap: wrap; gap: 0.375rem;">
                <MyChip
                  v-for="w in WALLPAPER_PRESETS"
                  :key="w.id || 'nebula'"
                  :active="wallpaper === w.id"
                  @click="wallpaper = w.id"
                >
                  {{ w.label }}
                </MyChip>
              </div>
            </div>

            <div style="display: flex; flex-direction: column; gap: 0.625rem;">
              <div style="font-size: 0.75rem; font-weight: 600; color: var(--my-fg-muted);">液态玻璃参数</div>
              <label style="display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.75rem;">
                <span style="display: flex; justify-content: space-between;"><span>模糊半径</span><code>{{ glass.blur }}px</code></span>
                <MyRange :model-value="glass.blur" :min="0" :max="24" @update:model-value="updateGlass('blur', $event)" />
              </label>
              <label style="display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.75rem;">
                <span style="display: flex; justify-content: space-between;"><span>不透明度</span><code>{{ glass.opacity }}%</code></span>
                <MyRange :model-value="glass.opacity" :min="0" :max="60" @update:model-value="updateGlass('opacity', $event)" />
              </label>
              <label style="display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.75rem;">
                <span style="display: flex; justify-content: space-between;"><span>折射强度</span><code>{{ glass.refraction }}</code></span>
                <MyRange :model-value="glass.refraction" :min="0" :max="44" @update:model-value="updateGlass('refraction', $event)" />
              </label>
              <label style="display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.75rem;">
                <span style="display: flex; justify-content: space-between;"><span>色散程度</span><code>{{ glass.chroma }}</code></span>
                <MyRange :model-value="glass.chroma" :min="0" :max="100" @update:model-value="updateGlass('chroma', $event)" />
              </label>
            </div>

            <div style="display: flex; flex-direction: column; gap: 0.5rem; padding-top: 0.75rem; border-top: 1px solid var(--my-canvas-border);">
              <MySwitch v-model="dockPinned" label="常驻底部 Dock" />
              <MySwitch v-model="dockAutoHide" label="Dock 自动隐藏" />
            </div>
          </div>
        </aside>
      </div>
    </div>

    <!-- Live Dock with crisp Lucide icons -->
    <MyDock
      v-if="showDock"
      :items="dockItems"
      :auto-hide="dockAutoHide"
      :max-visible="5"
      @select="onDockSelect"
    >
      <template #item-icon="{ item }">
        <component :is="dockIconMap[item.id] ?? Sparkles" :size="19" />
      </template>
    </MyDock>

    <!-- Global Command Palette -->
    <MyCommandPalette
      v-model:open="cmdOpen"
      :items="commandItems"
      placeholder="搜索组件名称、类名或快捷键…"
      @select="onCommandSelect"
    />

    <!-- Global Confirm Dialog & Toast Host -->
    <MyConfirmDialog />
    <MyToastContainer />
  </div>
</template>

<script setup lang="ts">
import {
  Activity,
  AppWindow,
  BookOpen,
  Bot,
  FileCode2,
  FileText,
  Folder,
  Home,
  Layers,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Play,
  Search,
  SlidersHorizontal,
  Sparkles,
  Sun,
} from 'lucide-vue-next'
import { computed, onBeforeUnmount, onMounted, ref, type Component } from 'vue'
import {
  ACCENT_PALETTES,
  DEFAULT_LIQUID_GLASS,
  MyAmbientBackground,
  MyBadge,
  MyButton,
  MyChip,
  MyCommandPalette,
  MyConfirmDialog,
  MyDock,
  MyGlass,
  MyRange,
  MySegmented,
  MySquircleIcon,
  MySwitch,
  MyToastContainer,
  MyTooltip,
  WALLPAPER_PRESETS,
  applyAccent,
  applyGlassVars,
  applyTheme,
  initTheme,
  isChromiumRefractionSupported,
  useToast,
  type AccentColor,
  type MyCommandItem,
  type MyDockItem,
  type ResolvedTheme,
} from '@mingyue-ui/vue'
import { DOC_GROUPS, DOC_PAGES, getDocPage, resolvePageId, type DocGroupId } from './data/docPages'
import ComponentDocsView from './views/ComponentDocsView.vue'
import GuidePages from './views/GuidePages.vue'

const toast = useToast()

const initial = initTheme({
  defaultMode: 'dark',
  defaultAccent: 'blue',
})

const resolvedTheme = ref<ResolvedTheme>(initial.resolved)
const accent = ref<AccentColor>(initial.accent)
const wallpaper = ref('')
const glass = ref({ ...initial.glass })
const refractionSupported = isChromiumRefractionSupported()

const isMobile = ref(typeof window !== 'undefined' ? window.innerWidth <= 900 : false)
const leftCollapsed = ref(false)
const mobileNavOpen = ref(false)
const mobileInspectorOpen = ref(false)
const inspectorCollapsed = ref(typeof window !== 'undefined' ? window.innerWidth < 1340 : false)
const inspectorOpenState = computed(() => (isMobile.value ? mobileInspectorOpen.value : !inspectorCollapsed.value))

const dockPinned = ref(false)
const dockAutoHide = ref(false)
const cmdOpen = ref(false)

const activePageId = ref(typeof window !== 'undefined' ? resolvePageId(window.location.hash) : 'quickstart')
const currentPage = computed(() => getDocPage(activePageId.value))
const currentGroupLabel = computed(() => DOC_GROUPS.find((g) => g.id === currentPage.value.group)?.label ?? '')
const currentIndex = computed(() => DOC_PAGES.findIndex((p) => p.id === activePageId.value))
const prevPage = computed(() => (currentIndex.value > 0 ? DOC_PAGES[currentIndex.value - 1] : null))
const nextPage = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < DOC_PAGES.length - 1
    ? DOC_PAGES[currentIndex.value + 1]
    : null,
)
const showDock = computed(() => dockPinned.value || activePageId.value === 'dock')

function pagesByGroup(group: DocGroupId) {
  return DOC_PAGES.filter((p) => p.group === group)
}

function closeDrawers() {
  mobileNavOpen.value = false
  mobileInspectorOpen.value = false
}

function navigate(id: string) {
  activePageId.value = id
  closeDrawers()
  if (typeof window !== 'undefined') {
    window.location.hash = `#/${id}`
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

function onHashChange() {
  activePageId.value = resolvePageId(window.location.hash)
}

function onResize() {
  isMobile.value = window.innerWidth <= 900
  if (!isMobile.value) closeDrawers()
}

function setThemeMode(mode: string) {
  const next = mode === 'light' ? 'light' : 'dark'
  resolvedTheme.value = applyTheme(next)
  applyAccent(accent.value, resolvedTheme.value)
}

function toggleTheme() {
  setThemeMode(resolvedTheme.value === 'dark' ? 'light' : 'dark')
}

function toggleInspector() {
  if (isMobile.value) {
    mobileInspectorOpen.value = !mobileInspectorOpen.value
  } else {
    inspectorCollapsed.value = !inspectorCollapsed.value
  }
}

function setAccent(next: AccentColor) {
  accent.value = next
  applyAccent(next, resolvedTheme.value)
}

function updateGlass(key: 'blur' | 'opacity' | 'refraction' | 'chroma', val: number) {
  glass.value = applyGlassVars({
    ...glass.value,
    [key]: val,
  })
}

function resetOptical() {
  glass.value = applyGlassVars({ ...DEFAULT_LIQUID_GLASS })
  wallpaper.value = ''
  setAccent('blue')
  toast.info('已恢复默认光学参数')
}

async function copyIdentifier(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    toast.success(`已复制 ${text}`)
  } catch {
    toast.info(text)
  }
}

const commandItems = computed<MyCommandItem[]>(() => [
  ...DOC_PAGES.map((p) => ({
    id: `page:${p.id}`,
    title: p.title,
    subtitle: p.vueNames?.join(' · ') || p.cssClasses?.join(' · ') || p.subtitle,
    badge: DOC_GROUPS.find((g) => g.id === p.group)?.label,
    keywords: p.keywords,
  })),
  {
    id: 'link:playground',
    title: '打开 Vue 3 Playground',
    subtitle: '前往 /playground/ 体验完整交互演练场',
    badge: '预览',
    keywords: ['playground', 'vue', 'demo'],
  },
  {
    id: 'link:html',
    title: '打开纯 HTML Demo',
    subtitle: '前往 /html/ 查看零框架原生 CSS 效果',
    badge: '预览',
    keywords: ['html', 'demo', 'core'],
  },
  {
    id: 'action:theme',
    title: resolvedTheme.value === 'dark' ? '切换为浅色主题' : '切换为深色主题',
    subtitle: '立即切换明暗主题并刷新折射效果',
    badge: '操作',
    keywords: ['theme', 'dark', 'light', '主题'],
  },
])

function onCommandSelect(item: MyCommandItem) {
  if (item.id.startsWith('page:')) {
    navigate(item.id.slice(5))
  } else if (item.id === 'link:playground') {
    window.open('./playground/', '_blank', 'noopener')
  } else if (item.id === 'link:html') {
    window.open('./html/', '_blank', 'noopener')
  } else if (item.id === 'action:theme') {
    toggleTheme()
  }
}

const dockIconMap: Record<string, Component> = {
  quickstart: Home,
  'optical-system': Layers,
  button: Sparkles,
  'window-header': AppWindow,
  'ai-toolkit': Bot,
  sparkline: Activity,
  'icon-tile': Folder,
}

const dockItems = computed<MyDockItem[]>(() => [
  { id: 'quickstart', title: '快速开始', active: activePageId.value === 'quickstart', util: true },
  { id: 'optical-system', title: '光学规范', active: activePageId.value === 'optical-system', util: true, dividerAfter: true },
  { id: 'button', title: '按钮', active: activePageId.value === 'button', background: 'linear-gradient(135deg,#3b82f6,#1d4ed8)' },
  { id: 'window-header', title: '窗口', active: activePageId.value === 'window-header', background: 'linear-gradient(135deg,#f59e0b,#d97706)', badge: 2 },
  { id: 'ai-toolkit', title: 'AI 工具', active: activePageId.value === 'ai-toolkit', background: 'linear-gradient(135deg,#8b5cf6,#6d28d9)' },
  { id: 'sparkline', title: '趋势图', active: activePageId.value === 'sparkline', background: 'linear-gradient(135deg,#10b981,#047857)' },
  { id: 'icon-tile', title: '图标砖', active: activePageId.value === 'icon-tile', background: 'linear-gradient(135deg,#f43f5e,#be123c)' },
])

function onDockSelect(item: MyDockItem) {
  navigate(item.id)
}

onMounted(() => {
  window.addEventListener('hashchange', onHashChange)
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('hashchange', onHashChange)
  window.removeEventListener('resize', onResize)
})
</script>
