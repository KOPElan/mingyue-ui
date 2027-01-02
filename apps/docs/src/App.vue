<template>
  <MyAmbientBackground :theme="resolvedTheme" :wallpaper="wallpaper" :dots="false" :orbs="false" />
  <MyNavbar :data-my-density="layoutDensity" size="lg" :container="false">
    <template #brand>
      <MyButton v-if="isMobile" variant="ghost" size="icon-sm" aria-label="打开导航" aria-haspopup="dialog" :aria-expanded="mobileNavOpen" @click="mobileNavOpen = true"><Menu :size="19" /></MyButton>
      <a :href="'#/' + DOC_HOME_ID" class="my-brand">
        <BrandMark v-if="!tinyPhone" :theme="resolvedTheme" :size="phone ? 24 : compact ? 32 : 40" />
        MingYue UI
      </a>
      <MyBadge v-if="!phone" tone="accent">v{{ version }}</MyBadge>
    </template>
    <template v-if="!isMobile" #default>
      <a v-for="item in sections" :key="item.id" :href="'#/' + item.id" class="my-navbar-link"
        :data-active="section === item.label" :aria-current="section === item.label ? 'true' : undefined">{{ item.label }}</a>
    </template>
    <template #actions>
      <MyButton v-if="phone" variant="ghost" size="icon-sm" aria-label="搜索文档" @click="cmdOpen = true"><Search :size="18" /></MyButton>
      <button v-else class="my-search-btn" aria-label="搜索文档" @click="cmdOpen = true">
        <Search :size="16" />搜索组件、API、指南…<kbd class="my-kbd">Ctrl K</kbd>
      </button>
      <a v-if="!phone" href="https://github.com/KOPElan/mingyue-ui" class="my-btn" data-variant="ghost" data-size="icon"
        aria-label="GitHub" target="_blank" rel="noopener"><Github :size="20" /></a>
      <a class="my-btn" data-variant="ghost" :data-size="phone ? 'icon-sm' : 'icon'"
        :lang="otherLanguage.lang" :hreflang="otherLanguage.lang" :title="otherLanguage.title" :aria-label="otherLanguage.title"
        :href="otherLanguage.path + '#/' + activePageId">{{ otherLanguage.label }}</a>
      <MyButton variant="ghost" :size="phone ? 'icon-sm' : 'icon'" :aria-label="resolvedTheme === 'dark' ? '切换浅色' : '切换深色'" @click="toggleTheme">
        <Sun v-if="resolvedTheme === 'dark'" :size="20" /><Moon v-else :size="20" />
      </MyButton>
      <MyButton variant="ghost" :size="phone ? 'icon-sm' : 'icon'" aria-label="主题与光学检查器" @click="mobileInspectorOpen = true">
        <SlidersHorizontal :size="19" />
      </MyButton>
    </template>
  </MyNavbar>

  <MyPageLayout :data-my-density="layoutDensity" :title="currentPage.title" :subtitle="componentSubtitle" :description="currentPage.subtitle">
    <template #rail><Catalog v-model:open="mobileNavOpen" :current="currentPage" @select="navigate" /></template>
    <template #breadcrumb>
      <MyBreadcrumb :items="breadcrumbs" aria-label="文档路径" @select="item => item.value && navigate(item.value)" />
    </template>
    <template v-if="currentPage.vueNames?.length" #actions>
      <MyButton variant="ghost" size="icon-sm" aria-label="复制组件名" title="复制组件名" @click="copyIdentifier(currentPage.vueNames[0])">
        <Copy :size="18" />
      </MyButton>
    </template>
    <div ref="content" :key="activePageId" class="my-stack" data-gap="lg">
      <DrawerGuide v-if="activePageId === 'drawer'" :meta="currentPage" :theme="resolvedTheme" />
      <LayoutGuide v-else-if="activePageId === 'layout'" :meta="currentPage" />
      <DesignGuide v-else-if="['overview','foundations','responsive','mobile-navigation','page-layout'].includes(activePageId)" :page="activePageId" :theme="resolvedTheme" />
      <GuidePages v-else-if="['quickstart','optical-system','typography-theme','icons','css-reference','ai-toolkit'].includes(activePageId)"
        :page-id="activePageId" @navigate="navigate" />
      <ComponentDocsView v-else :theme="resolvedTheme" :meta="currentPage" :current-wallpaper="wallpaper" :dock-auto-hide="dockAutoHide"
        @update-wallpaper="wallpaper = $event" @update-dock-auto-hide="dockAutoHide = $event" @open-command="cmdOpen = true"
        @open-inspector="mobileInspectorOpen = true" @toggle-theme="toggleTheme" />
      <div v-if="currentPage.vueNames" class="my-row">
        <MyButton v-for="name in [...currentPage.vueNames, ...(currentPage.cssClasses || [])]" :key="name"
          size="sm" variant="soft" :title="'复制 ' + name" @click="copyIdentifier(name)">{{ name }}</MyButton>
      </div>
    </div>
    <nav class="my-row my-between" aria-label="翻页">
      <a v-if="prevPage" class="my-navbar-link" :href="'#/' + prevPage.id">← {{ prevPage.title }}</a>
      <a v-if="nextPage" class="my-navbar-link" :href="'#/' + nextPage.id">{{ nextPage.title }} →</a>
    </nav>
    <template #aside>
      <MyNavList variant="outline" aria-label="本页目录" :items="outline" :model-value="String(cursor)" @select="item => jump(Number(item.id))">
        <template #header>本页目录</template>
      </MyNavList>
    </template>
  </MyPageLayout>

  <MyDrawer v-model:open="mobileInspectorOpen" title="主题与光学检查器" :surface-opacity="0.93" side="right" width="340px" close-label="关闭检查器">
    <InspectorPanel
      :show-header="false"
      :density="density"
      @update:density="setDensity"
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
    <template #footer>
      <MyButton variant="ghost" @click="resetOptical">重置光学参数</MyButton>
      <MyButton variant="primary" @click="mobileInspectorOpen = false">完成</MyButton>
    </template>
  </MyDrawer>
  <!-- Live Dock with crisp Lucide icons -->
  <MyDock
    v-if="showDock"
    :items="dockItems"
    :auto-hide="dockAutoHide"
    fit
    :max-visible="5"
    more-label="更多"
    expand-label="展开快捷 Dock"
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
</template>
<script setup lang="ts">
import { english, links, otherLanguage } from '../../i18n/site'
import BrandMark from './components/BrandMark.vue'
import { Activity, Copy, AppWindow, Bot, Folder, Home, Layers, Menu, Moon, Search, SlidersHorizontal, Sparkles, Sun, Github } from 'lucide-vue-next'
import { nextTick, watch } from 'vue'
import { useDocDensity } from './composables/useDocDensity'
import { useBreakpoint } from '@mingyue-ui/vue'
import { version } from '../package.json'
import DrawerGuide from './views/DrawerGuide.vue'
import LayoutGuide from './views/LayoutGuide.vue'
import DesignGuide from './views/DesignGuide.vue'
import Catalog from './components/Catalog.vue'
import { computed, onBeforeUnmount, onMounted, ref, type Component } from 'vue'
import {
  DEFAULT_LIQUID_GLASS,
  MyAmbientBackground, MyNavbar, MyPageLayout, MyBadge, MyNavList, MyBreadcrumb,
  MyButton,
  MyCommandPalette,
  MyConfirmDialog,
  MyDock,
  MyDrawer,
  MyToastContainer,
  applyAccent,
  applyGlassVars,
  applyTheme,
  initTheme,
  useToast,
  type AccentColor,
  type MyCommandItem,
  type MyDockItem,
  type ResolvedTheme,
} from '@mingyue-ui/vue'
import InspectorPanel from './components/InspectorPanel.vue'
import { useDocMode } from './composables/useDocMode'
import { DOC_GROUPS, DOC_HOME_ID, DOC_PAGES, getDocPage, resolvePageId } from './data/docPages'
import ComponentDocsView from './views/ComponentDocsView.vue'
import GuidePages from './views/GuidePages.vue'

const toast = useToast()
const { codeMode, setCodeMode } = useDocMode()

const initial = initTheme({
  defaultMode: 'light',
  defaultAccent: 'blue',
})

const resolvedTheme = ref<ResolvedTheme>(initial.resolved)
const accent = ref<AccentColor>(initial.accent)
const wallpaper = ref('')
const glass = ref({ ...initial.glass })
const mobileNavOpen = ref(false)
const mobileInspectorOpen = ref(false)
const dockPinned = ref(false)
const dockAutoHide = ref(false)

const cmdOpen = ref(false)

const activePageId = ref(typeof window !== 'undefined' ? resolvePageId(window.location.hash) : DOC_HOME_ID)
const currentPage = computed(() => getDocPage(activePageId.value))
const componentSubtitle = computed(() => {
  const name = currentPage.value.vueNames?.[0]
  if (!english) return name?.replace(/^My/, '')
  return name
})
const currentGroupLabel = computed(() => DOC_GROUPS.find((g) => g.id === currentPage.value.group)?.label ?? '')
const currentIndex = computed(() => DOC_PAGES.findIndex((p) => p.id === activePageId.value))
const prevPage = computed(() => (currentIndex.value > 0 ? DOC_PAGES[currentIndex.value - 1] : null))
const nextPage = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < DOC_PAGES.length - 1
    ? DOC_PAGES[currentIndex.value + 1]
    : null,
)
const showDock = computed(() => dockPinned.value || activePageId.value === 'dock')

function navigate(id: string) {
  activePageId.value = id
  mobileNavOpen.value = false
  if (typeof window !== 'undefined') {
    window.location.hash = `#/${id}`
    window.scrollTo({ top: 0, behavior: "instant" })
  }
}

function onHashChange() {
  activePageId.value = resolvePageId(window.location.hash)
}

function setThemeMode(mode: string) {
  const next = mode === 'light' ? 'light' : 'dark'
  resolvedTheme.value = applyTheme(next)
  applyAccent(accent.value, resolvedTheme.value)
}

function toggleTheme() {
  setThemeMode(resolvedTheme.value === 'dark' ? 'light' : 'dark')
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
    group: '文档页面',
    title: p.title,
    subtitle: p.vueNames?.join(' · ') || p.cssClasses?.join(' · ') || p.subtitle,
    badge: DOC_GROUPS.find((g) => g.id === p.group)?.label,
    keywords: p.keywords,
  })),
  {
    id: 'link:playground',
    title: '打开 Vue 3 Playground',
    subtitle: '前往 /playground/ 体验完整交互演练场',
    group: '快捷操作',
    badge: '预览',
    keywords: ['playground', 'vue', 'demo'],
  },
  {
    id: 'link:html',
    title: '打开纯 HTML Demo',
    subtitle: '前往 /html/ 查看零框架原生 CSS 效果',
    group: '快捷操作',
    badge: '预览',
    keywords: ['html', 'demo', 'core'],
  },
  {
    id: 'action:theme',
    group: '快捷操作',
    title: resolvedTheme.value === 'dark' ? '切换为浅色主题' : '切换为深色主题',
    subtitle: '立即切换明暗主题并刷新折射效果',
    badge: '操作',
    keywords: ['theme', 'dark', 'light', '主题'],
  },
  {
    id: 'action:code-mode',
    group: '快捷操作',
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
    window.open(links.playground, '_blank', 'noopener')
  } else if (item.id === 'link:html') {
    window.open(links.html, '_blank', 'noopener')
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
  'nav-list': Folder,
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
  { id: 'nav-list', title: '侧边导航', active: activePageId.value === 'nav-list', background: 'linear-gradient(135deg,#06b6d4,#0369a1)' },
  { id: 'sparkline', title: '趋势图', active: activePageId.value === 'sparkline', background: 'linear-gradient(135deg,#10b981,#047857)' },
  { id: 'icon-tile', title: '图标砖', active: activePageId.value === 'icon-tile', background: 'linear-gradient(135deg,#f43f5e,#be123c)' },
])

function onDockSelect(item: MyDockItem) {
  navigate(item.id)
}

const sections = [{ id: 'foundations', label: '设计规范' }, { id: 'overview', label: '组件' }, { id: 'css-reference', label: '工具' }]
const section = computed(() => currentPage.value.group === 'design' ? '设计规范' : currentPage.value.group === 'tools' ? '工具' : '组件')
const isMobile = useBreakpoint('lg')
const phone = useBreakpoint('md')
// Match the narrow brand treatment used by the navbar for icon tiles.
const tinyScreen = window.matchMedia('(width < 23rem)')
const tinyPhone = ref(tinyScreen.matches)
function syncBrand() { tinyPhone.value = tinyScreen.matches }
const { density, setDensity, layoutDensity } = useDocDensity(isMobile)
const compact = computed(() => layoutDensity.value === 'compact')
const content = ref<HTMLElement>()
const headings = ref<string[]>([])
const outline = computed(() => headings.value.map((label, i) => ({ label, id: String(i) })))
const breadcrumbs = computed(() => section.value === currentGroupLabel.value ? [{ label: section.value, value: "foundations" }] : [
  { label: section.value, value: sections.find(item => item.label === section.value)?.id },
  { label: currentGroupLabel.value, value: DOC_PAGES.find(page => page.group === currentPage.value.group)?.id },
])
const cursor = ref(0)
let nodes: HTMLElement[] = []
let threshold = 0
function measureOutline() {
  const margin = nodes[0] && parseFloat(getComputedStyle(nodes[0]).scrollMarginTop)
  threshold = (margin || document.querySelector('.my-navbar')?.getBoundingClientRect().height || 0) + 6
  syncCursor()
}
watch(layoutDensity, measureOutline, { flush: 'post' })
function syncCursor() {
  cursor.value = 0
  nodes.forEach((node, i) => {
    if (node.getBoundingClientRect().top <= threshold) cursor.value = i
  })
  if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2)
    cursor.value = Math.max(0, nodes.length - 1)
}
function jump(i: number) {
  nodes[i]?.scrollIntoView({ block: 'start' })
  cursor.value = i
}
watch(activePageId, async () => {
  mobileNavOpen.value = false
  mobileInspectorOpen.value = false
  document.title = currentPage.value.title + " · MingYue UI"
  await nextTick()
  window.scrollTo(0, 0)
  nodes = Array.from(content.value?.querySelectorAll<HTMLElement>('h2, h3, [data-heading]') ?? [])
  if (!nodes.length && content.value) nodes = [content.value]
  headings.value = nodes.map(node => node.dataset.heading || (node === content.value ? currentPage.value.title : node.innerText))
  measureOutline()
  const link = document.querySelector('.my-page-rail [aria-current]')
  if (link && link.getBoundingClientRect().bottom > window.innerHeight) link.scrollIntoView({ block: 'nearest' })
}, { immediate: true })
onMounted(() => {
  tinyScreen.addEventListener('change', syncBrand)
  window.addEventListener('resize', measureOutline)
  window.addEventListener('hashchange', onHashChange)
  window.addEventListener('scroll', syncCursor, { passive: true })
})
onBeforeUnmount(() => {
  tinyScreen.removeEventListener('change', syncBrand)
  window.removeEventListener('resize', measureOutline)
  window.removeEventListener('hashchange', onHashChange)
  window.removeEventListener('scroll', syncCursor)
})
</script>
