<template>
  <div style="min-height: 100dvh; position: relative; color: var(--my-fg);">
    <!-- Built-in Ambient Background + Soft Refraction Orbs -->
    <MyAmbientBackground :theme="resolvedTheme" :wallpaper="wallpaper" :dots="true" :orbs="true" />

    <!-- Signature Sticky Floating Liquid Glass Pill Navbar -->
    <header class="my-container my-navbar">
      <MyGlass pill class="my-navbar-pill">
        <div class="my-row" style="flex-wrap: nowrap; min-width: 0;">
          <MyButton
            variant="ghost"
            size="icon-sm"
            class="my-show-mobile"
            aria-label="打开导航"
            @click="mobileNavOpen = true"
          >
            <Menu :size="17" />
          </MyButton>
          <MyButton
            v-if="leftCollapsed"
            variant="ghost"
            size="icon-sm"
            class="my-hide-mobile"
            title="展开导航栏"
            aria-label="展开导航栏"
            @click="leftCollapsed = false"
          >
            <PanelLeftOpen :size="16" />
          </MyButton>
          <button
            type="button"
            class="my-row"
            style="flex-wrap: nowrap; border: 0; background: transparent; padding: 0; color: var(--my-fg); font-family: inherit; cursor: pointer; flex-shrink: 0;"
            @click="navigate('quickstart')"
          >
            <MySquircleIcon surface="blue" size="xs">
              <Sparkles :size="14" />
            </MySquircleIcon>
            <span style="font-size: 0.9375rem; font-weight: 700; letter-spacing: -0.015em; white-space: nowrap;">
              MingYue UI
            </span>
            <MyBadge tone="accent" class="my-hide-mobile">v0.2.0</MyBadge>
          </button>
        </div>

        <nav class="my-row my-hide-mobile" style="gap: 0.1875rem;" aria-label="主导航">
          <button
            type="button"
            class="my-navbar-link"
            :data-active="activePageId !== 'css-reference' ? 'true' : 'false'"
            @click="navigate('quickstart')"
          >
            <BookOpen :size="14" />
            <span>文档</span>
          </button>
          <button
            type="button"
            class="my-navbar-link"
            :data-active="activePageId === 'css-reference' ? 'true' : 'false'"
            @click="navigate('css-reference')"
          >
            <Code2 :size="14" />
            <span>Class 速查</span>
          </button>
          <a class="my-navbar-link" href="./playground/" target="_blank" rel="noopener">
            <Play :size="14" />
            <span>Playground</span>
          </a>
          <a class="my-navbar-link" href="./html/" target="_blank" rel="noopener">
            <FileCode2 :size="14" />
            <span>HTML Demo</span>
          </a>
        </nav>

        <div class="my-row" style="flex-wrap: nowrap; gap: 0.375rem; flex-shrink: 0;">
          <div class="my-segmented my-hide-mobile" data-size="sm" role="group" aria-label="代码示例模式">
            <button
              type="button"
              class="my-tab"
              :data-active="codeMode === 'vue' ? 'true' : 'false'"
              @click="setCodeMode('vue')"
            >
              Vue
            </button>
            <button
              type="button"
              class="my-tab"
              :data-active="codeMode === 'html' ? 'true' : 'false'"
              @click="setCodeMode('html')"
            >
              HTML
            </button>
          </div>
          <button type="button" class="my-search-btn my-hide-mobile" style="min-width: 132px;" @click="cmdOpen = true">
            <span class="my-row" style="gap: 0.4rem; flex-wrap: nowrap;">
              <Search :size="13" />
              <span>搜索…</span>
            </span>
            <kbd class="my-kbd">⌘K</kbd>
          </button>
          <MyButton variant="ghost" size="icon-sm" class="my-show-mobile" aria-label="搜索" @click="cmdOpen = true">
            <Search :size="16" />
          </MyButton>
          <span class="my-divider my-hide-mobile" />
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

    <!-- Pure MingYue UI Unified Workspace Shell -->
    <div class="my-container" style="position: relative; z-index: 10; margin-top: 1.125rem; margin-bottom: 5.5rem;">
      <div class="my-window-shell my-workspace">
        <div class="my-window-glass-bg" aria-hidden="true" />
        <!-- Desktop Integrated Left Sidebar Rail -->
        <aside class="my-workspace-rail" :data-collapsed="leftCollapsed ? 'true' : 'false'" style="--my-sidebar-w: 236px;">
          <div class="my-workspace-sticky">
            <div style="display: flex; align-items: center; justify-content: space-between; padding: 0 0.375rem 0.625rem; margin-bottom: 0.75rem; border-bottom: 1px solid var(--my-canvas-border);">
              <span style="font-size: 0.72rem; font-weight: 600; color: var(--my-fg-subtle);">组件目录</span>
              <MyButton variant="ghost" size="icon-xs" title="收起导航栏" aria-label="收起导航栏" @click="leftCollapsed = true">
                <PanelLeftClose :size="14" />
              </MyButton>
            </div>

            <div v-for="group in DOC_GROUPS" :key="group.id" style="margin-bottom: 1rem;">
              <div class="my-nav-group-label">{{ group.label }}</div>
              <button
                v-for="page in pagesByGroup(group.id)"
                :key="page.id"
                type="button"
                class="my-nav-item"
                :data-active="activePageId === page.id ? 'true' : 'false'"
                style="justify-content: space-between; padding: 0.4375rem 0.625rem;"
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

            <div style="margin-top: auto; padding-top: 0.75rem; border-top: 1px solid var(--my-canvas-border);">
              <MyBadge :tone="refractionSupported ? 'success' : 'warning'">
                {{ refractionSupported ? 'SVG 折射已启用' : 'CSS Blur 回退' }}
              </MyBadge>
            </div>
          </div>
        </aside>

        <!-- Continuous Flat Content Stream -->
        <main class="my-workspace-main">
          <div class="my-stack" data-gap="lg" style="max-width: 820px; margin: 0 auto; gap: 1.75rem;">
            <header class="my-stack" data-gap="sm" style="padding-bottom: 1.125rem; border-bottom: 1px solid var(--my-canvas-border);">
              <div class="my-eyebrow">{{ currentGroupLabel }}</div>
              <div class="my-row">
                <h1 class="my-heading" style="font-size: 1.75rem;">{{ currentPage.title }}</h1>
                <MyBadge v-if="currentPage.badge" tone="accent">{{ currentPage.badge }}</MyBadge>
              </div>
              <p class="my-lead">{{ currentPage.subtitle }}</p>
              <div v-if="currentPage.vueNames?.length || currentPage.cssClasses?.length" class="my-row" style="margin-top: 0.25rem;">
                <button
                  v-for="name in currentPage.vueNames"
                  :key="name"
                  type="button"
                  class="my-btn"
                  data-variant="ghost"
                  data-size="xs"
                  style="font-family: var(--my-font-mono); border: 1px solid var(--my-canvas-border); background: var(--my-canvas-sub);"
                  title="点击复制组件名"
                  @click="copyIdentifier(name)"
                >
                  &lt;{{ name }} /&gt;
                </button>
                <button
                  v-for="cls in currentPage.cssClasses"
                  :key="cls"
                  type="button"
                  class="my-btn"
                  data-variant="ghost"
                  data-size="xs"
                  style="font-family: var(--my-font-mono); border: 1px solid var(--my-canvas-border); background: var(--my-canvas-sub);"
                  title="点击复制类名"
                  @click="copyIdentifier(cls)"
                >
                  {{ cls }}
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

            <nav class="my-grid-2" style="padding-top: 1.25rem; border-top: 1px solid var(--my-canvas-border);" aria-label="翻页">
              <button
                v-if="prevPage"
                type="button"
                class="my-card-link"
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
                class="my-card-link"
                style="text-align: right; align-items: flex-end;"
                @click="navigate(nextPage.id)"
              >
                <span style="font-size: 0.72rem; color: var(--my-fg-subtle);">下一篇 →</span>
                <span style="font-size: 0.875rem; font-weight: 600;">{{ nextPage.title }}</span>
              </button>
            </nav>
          </div>
        </main>

        <!-- Desktop Integrated Right Inspector Rail -->
        <aside class="my-workspace-rail" data-side="right" :data-collapsed="inspectorCollapsed ? 'true' : 'false'" style="--my-sidebar-w: 268px;">
          <div class="my-workspace-sticky" style="padding: 1.125rem;">
            <InspectorPanel
              :resolved-theme="resolvedTheme"
              :accent="accent"
              :wallpaper="wallpaper"
              :glass="glass"
              :dock-pinned="dockPinned"
              :dock-auto-hide="dockAutoHide"
              @reset="resetOptical"
              @update:theme="setThemeMode"
              @update:accent="setAccent"
              @update:wallpaper="(id) => (wallpaper = id)"
              @update:glass="updateGlass"
              @update:dock-pinned="(val) => (dockPinned = val)"
              @update:dock-auto-hide="(val) => (dockAutoHide = val)"
            />
          </div>
        </aside>
      </div>
    </div>

    <!-- Mobile Navigation Drawer (built with MyDrawer — zero custom CSS) -->
    <MyDrawer v-model:open="mobileNavOpen" title="组件目录" side="left" width="280px">
      <div style="margin-bottom: 1rem; padding-bottom: 0.75rem; border-bottom: 1px solid var(--my-canvas-border);">
        <div class="my-nav-group-label">代码示例模式</div>
        <div class="my-segmented" data-size="sm" style="width: 100%; display: flex;" role="group" aria-label="代码示例模式">
          <button
            type="button"
            class="my-tab"
            style="flex: 1;"
            :data-active="codeMode === 'vue' ? 'true' : 'false'"
            @click="setCodeMode('vue')"
          >
            Vue 3
          </button>
          <button
            type="button"
            class="my-tab"
            style="flex: 1;"
            :data-active="codeMode === 'html' ? 'true' : 'false'"
            @click="setCodeMode('html')"
          >
            纯 HTML
          </button>
        </div>
      </div>
      <div v-for="group in DOC_GROUPS" :key="group.id" style="margin-bottom: 1rem;">
        <div class="my-nav-group-label">{{ group.label }}</div>
        <button
          v-for="page in pagesByGroup(group.id)"
          :key="page.id"
          type="button"
          class="my-nav-item"
          :data-active="activePageId === page.id ? 'true' : 'false'"
          style="justify-content: space-between;"
          @click="navigate(page.id)"
        >
          <span>{{ page.title }}</span>
          <MyBadge v-if="page.badge" tone="neutral" style="font-size: 0.625rem; padding: 0.1rem 0.35rem;">
            {{ page.badge }}
          </MyBadge>
        </button>
      </div>
    </MyDrawer>

    <!-- Mobile Inspector Drawer (built with MyDrawer — zero custom CSS) -->
    <MyDrawer v-model:open="mobileInspectorOpen" title="主题与光学检查器" side="right" width="300px">
      <InspectorPanel
        :show-header="false"
        :resolved-theme="resolvedTheme"
        :accent="accent"
        :wallpaper="wallpaper"
        :glass="glass"
        :dock-pinned="dockPinned"
        :dock-auto-hide="dockAutoHide"
        @reset="resetOptical"
        @update:theme="setThemeMode"
        @update:accent="setAccent"
        @update:wallpaper="(id) => (wallpaper = id)"
        @update:glass="updateGlass"
        @update:dock-pinned="(val) => (dockPinned = val)"
        @update:dock-auto-hide="(val) => (dockAutoHide = val)"
      />
    </MyDrawer>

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

    <!-- Global Command Palette, Confirm Dialog & Toast Host -->
    <MyCommandPalette
      v-model:open="cmdOpen"
      :items="commandItems"
      placeholder="搜索组件名称、类名或快捷键…"
      @select="onCommandSelect"
    />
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
  Code2,
  FileCode2,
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
  DEFAULT_LIQUID_GLASS,
  MyAmbientBackground,
  MyBadge,
  MyButton,
  MyCommandPalette,
  MyConfirmDialog,
  MyDock,
  MyDrawer,
  MyGlass,
  MySquircleIcon,
  MyToastContainer,
  MyTooltip,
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
import InspectorPanel from './components/InspectorPanel.vue'
import { useDocMode } from './composables/useDocMode'
import { DOC_GROUPS, DOC_PAGES, getDocPage, resolvePageId, type DocGroupId } from './data/docPages'
import ComponentDocsView from './views/ComponentDocsView.vue'
import GuidePages from './views/GuidePages.vue'

const toast = useToast()
const { codeMode, setCodeMode } = useDocMode()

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

function navigate(id: string) {
  activePageId.value = id
  mobileNavOpen.value = false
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
  if (!isMobile.value) {
    mobileNavOpen.value = false
    mobileInspectorOpen.value = false
  }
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
  {
    id: 'action:code-mode',
    title: codeMode.value === 'vue' ? '切换为纯 HTML 代码模式' : '切换为 Vue 3 代码模式',
    subtitle: '所有组件示例默认切换至对应语言代码标签',
    badge: '模式',
    keywords: ['html', 'vue', 'mode', '切换', '代码'],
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
  } else if (item.id === 'action:code-mode') {
    setCodeMode(codeMode.value === 'vue' ? 'html' : 'vue')
    toast.info(`已切换为 ${codeMode.value === 'html' ? '纯 HTML' : 'Vue 3'} 代码模式`)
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
