<template>
  <div class="docs-root">
    <!-- Live Ambient Background -->
    <MyAmbientBackground :theme="resolvedTheme" :wallpaper="wallpaper" :dots="true" />

    <!-- Floating Liquid Glass Topbar (Layer 1 — outside scroll container) -->
    <header class="docs-topbar">
      <div class="docs-topbar-inner">
        <div v-my-glass class="my-glass my-pill docs-topbar-pill">
          <MyButton
            variant="ghost"
            size="icon-sm"
            class="docs-mobile-only"
            aria-label="打开导航菜单"
            @click="mobileNavOpen = !mobileNavOpen"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </MyButton>
          <MySquircleIcon surface="blue" size="xs">M</MySquircleIcon>
          <span style="font-weight: 700; font-size: 0.9rem; letter-spacing: -0.01em; white-space: nowrap;">
            MingYue UI
          </span>
          <MyBadge tone="accent" class="docs-desktop-only">v0.2.0</MyBadge>
        </div>

        <div class="docs-topbar-center">
          <MySearchInput
            v-model="quickSearch"
            variant="glass"
            size="sm"
            shortcut="⌘K"
            placeholder="搜索组件、CSS 类名或规范…"
            @focus="openCommandFromSearch"
          />
        </div>

        <div v-my-glass class="my-glass my-pill docs-topbar-pill" style="gap: 0.25rem; padding: 0 0.375rem;">
          <a
            class="my-btn docs-desktop-only"
            data-variant="ghost"
            data-size="sm"
            href="./html/"
            target="_blank"
            rel="noopener"
          >
            HTML Demo
          </a>
          <a
            class="my-btn docs-desktop-only"
            data-variant="ghost"
            data-size="sm"
            href="./llms.txt"
            target="_blank"
            rel="noopener"
          >
            llms.txt
          </a>
          <MyButton
            variant="ghost"
            size="icon-sm"
            :title="resolvedTheme === 'dark' ? '切换浅色主题' : '切换深色主题'"
            :aria-label="resolvedTheme === 'dark' ? '切换浅色主题' : '切换深色主题'"
            @click="toggleTheme"
          >
            <svg v-if="resolvedTheme === 'dark'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
            <svg v-else width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          </MyButton>
          <MyButton
            variant="soft"
            size="icon-sm"
            title="光学与主题检查器"
            aria-label="光学与主题检查器"
            @click="toggleInspector"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z" />
              <path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
              <path d="M12 2v2M12 20v2" />
            </svg>
          </MyButton>
        </div>
      </div>
    </header>

    <!-- Main Documentation Shell (Layer 3 — Calm Canvas) -->
    <div class="docs-shell-wrap">
      <div class="docs-layout-frame">
        <!-- Left Navigation Sidebar -->
        <MySidebar
          v-model:mobile-open="mobileNavOpen"
          side="left"
          width="244px"
          :drawer="isMobile"
        >
          <div class="docs-nav-scroll">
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
          </div>
        </MySidebar>

        <!-- Center Documentation Article -->
        <main class="docs-main">
          <header class="docs-page-header">
            <div class="docs-page-title-row">
              <h1 class="docs-page-title">{{ currentPage.title }}</h1>
              <MyBadge v-if="currentPage.badge" tone="accent">{{ currentPage.badge }}</MyBadge>
            </div>
            <p class="docs-page-subtitle">{{ currentPage.subtitle }}</p>
          </header>

          <GuidePages
            v-if="isGuideOrCorePage"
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

          <!-- Prev / Next Pager -->
          <nav class="docs-pager" aria-label="文档翻页">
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
        </main>

        <!-- Right Live Optical & Theme Inspector -->
        <MySidebar
          v-model:collapsed="inspectorCollapsed"
          v-model:mobile-open="mobileInspectorOpen"
          side="right"
          width="268px"
          :drawer="isMobile"
        >
          <div class="docs-nav-scroll" style="display: flex; flex-direction: column; gap: 1rem; padding: 1rem;">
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
              <div style="font-size: 0.75rem; font-weight: 600; color: var(--my-fg-muted);">液态玻璃光学参数</div>

              <label style="display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.75rem;">
                <span style="display: flex; justify-content: space-between;">
                  <span>模糊半径 (Blur)</span>
                  <code>{{ glass.blur }}px</code>
                </span>
                <MyRange :model-value="glass.blur" :min="0" :max="24" @update:model-value="updateGlass('blur', $event)" />
              </label>

              <label style="display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.75rem;">
                <span style="display: flex; justify-content: space-between;">
                  <span>不透明度 (Opacity)</span>
                  <code>{{ glass.opacity }}%</code>
                </span>
                <MyRange :model-value="glass.opacity" :min="0" :max="60" @update:model-value="updateGlass('opacity', $event)" />
              </label>

              <label style="display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.75rem;">
                <span style="display: flex; justify-content: space-between;">
                  <span>折射强度 (Refraction)</span>
                  <code>{{ glass.refraction }}</code>
                </span>
                <MyRange :model-value="glass.refraction" :min="0" :max="44" @update:model-value="updateGlass('refraction', $event)" />
              </label>

              <label style="display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.75rem;">
                <span style="display: flex; justify-content: space-between;">
                  <span>色散程度 (Chroma)</span>
                  <code>{{ glass.chroma }}</code>
                </span>
                <MyRange :model-value="glass.chroma" :min="0" :max="100" @update:model-value="updateGlass('chroma', $event)" />
              </label>
            </div>

            <div style="display: flex; flex-direction: column; gap: 0.5rem; padding-top: 0.5rem; border-top: 1px solid var(--my-canvas-border);">
              <MySwitch v-model="dockPinned" label="常驻底部 Dock" />
              <MySwitch v-model="dockAutoHide" label="Dock 自动隐藏" />
            </div>
          </div>
        </MySidebar>
      </div>
    </div>

    <!-- Live Dock (shown on #/my-dock or when pinned in Inspector) -->
    <MyDock
      v-if="showDock"
      :items="dockItems"
      :auto-hide="dockAutoHide"
      :max-visible="5"
      @select="onDockSelect"
    >
      <template #item-icon="{ item }">
        <span style="font-size: 0.8rem; font-weight: 700; color: #fff;">{{ item.title.slice(0, 1) }}</span>
      </template>
    </MyDock>

    <!-- Global Command Palette -->
    <MyCommandPalette
      v-model:open="cmdOpen"
      :items="commandItems"
      placeholder="跳转组件文档、CSS 规范或执行操作…"
      @select="onCommandSelect"
    />

    <!-- Global Toast Host -->
    <MyToastContainer />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import {
  ACCENT_PALETTES,
  DEFAULT_LIQUID_GLASS,
  MyAmbientBackground,
  MyBadge,
  MyButton,
  MyChip,
  MyCommandPalette,
  MyDock,
  MyRange,
  MySearchInput,
  MySegmented,
  MySidebar,
  MySquircleIcon,
  MySwitch,
  MyToastContainer,
  WALLPAPER_PRESETS,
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
import { DOC_GROUPS, DOC_PAGES, getDocPage, type DocGroupId } from './data/docPages'
import ComponentDocsView from './views/ComponentDocsView.vue'
import GuidePages from './views/GuidePages.vue'

const toast = useToast()

// Initialize persisted theme, accent, and optical glass variables
const initial = initTheme({
  defaultMode: 'dark',
  defaultAccent: 'blue',
})

const resolvedTheme = ref<ResolvedTheme>(initial.resolved)
const accent = ref<AccentColor>(initial.accent)
const wallpaper = ref('')
const glass = ref({ ...initial.glass })

// Responsive layout & Inspector
const isMobile = ref(typeof window !== 'undefined' ? window.innerWidth <= 820 : false)
const mobileNavOpen = ref(false)
const mobileInspectorOpen = ref(false)
const inspectorCollapsed = ref(typeof window !== 'undefined' ? window.innerWidth < 1200 : false)

// Dock & Command Palette
const dockPinned = ref(false)
const dockAutoHide = ref(false)
const cmdOpen = ref(false)
const quickSearch = ref('')

// Hash routing
function readHashId(): string {
  if (typeof window === 'undefined') return 'quickstart'
  const raw = window.location.hash.replace(/^#\/?/, '').trim()
  if (!raw) return 'quickstart'
  return DOC_PAGES.some((p) => p.id === raw) ? raw : 'quickstart'
}

const activePageId = ref(readHashId())
const currentPage = computed(() => getDocPage(activePageId.value))
const currentIndex = computed(() => DOC_PAGES.findIndex((p) => p.id === activePageId.value))
const prevPage = computed(() => (currentIndex.value > 0 ? DOC_PAGES[currentIndex.value - 1] : null))
const nextPage = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < DOC_PAGES.length - 1
    ? DOC_PAGES[currentIndex.value + 1]
    : null,
)
const isGuideOrCorePage = computed(
  () => currentPage.value.group === 'guide' || currentPage.value.group === 'core',
)

const showDock = computed(() => dockPinned.value || activePageId.value === 'my-dock')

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
  activePageId.value = readHashId()
}

function onResize() {
  isMobile.value = window.innerWidth <= 820
  if (!isMobile.value) {
    mobileNavOpen.value = false
    mobileInspectorOpen.value = false
  }
}

// Theme & Optical controls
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
  toast.info('已恢复默认光学参数与配色')
}

// Command Palette
const commandItems = computed<MyCommandItem[]>(() => [
  ...DOC_PAGES.map((p) => ({
    id: `page:${p.id}`,
    title: p.title,
    subtitle: p.subtitle,
    badge: p.badge ?? DOC_GROUPS.find((g) => g.id === p.group)?.label,
    keywords: p.keywords,
  })),
  {
    id: 'action:theme',
    title: resolvedTheme.value === 'dark' ? '切换到浅色主题' : '切换到深色主题',
    subtitle: '立即切换暗色 / 浅色外观并刷新折射材质',
    badge: '操作',
    keywords: ['theme', 'dark', 'light', '主题'],
  },
  {
    id: 'action:dock',
    title: dockPinned.value ? '隐藏底部 Dock' : '常驻显示底部 Dock',
    subtitle: '在任意文档页面底部预览交互式 Dock',
    badge: '操作',
    keywords: ['dock', '程序坞'],
  },
])

function openCommandFromSearch() {
  cmdOpen.value = true
  quickSearch.value = ''
}

function onCommandSelect(item: MyCommandItem) {
  if (item.id.startsWith('page:')) {
    navigate(item.id.slice(5))
  } else if (item.id === 'action:theme') {
    toggleTheme()
  } else if (item.id === 'action:dock') {
    dockPinned.value = !dockPinned.value
  }
}

// Live Dock items
const dockItems = computed<MyDockItem[]>(() => [
  { id: 'quickstart', title: '快速开始', active: activePageId.value === 'quickstart', util: true },
  { id: 'optical-system', title: '光学规范', active: activePageId.value === 'optical-system', util: true, dividerAfter: true },
  { id: 'my-button', title: '按钮', active: activePageId.value === 'my-button', background: 'linear-gradient(135deg,#3b82f6,#1d4ed8)' },
  { id: 'my-window-modal', title: '窗口', active: activePageId.value === 'my-window-modal', background: 'linear-gradient(135deg,#f59e0b,#d97706)', badge: 2 },
  { id: 'ai-toolkit', title: 'AI 工具', active: activePageId.value === 'ai-toolkit', background: 'linear-gradient(135deg,#8b5cf6,#6d28d9)' },
  { id: 'my-sparkline', title: '监控图', active: activePageId.value === 'my-sparkline', background: 'linear-gradient(135deg,#10b981,#047857)' },
  { id: 'my-toast', title: '通知', active: activePageId.value === 'my-toast', background: 'linear-gradient(135deg,#f43f5e,#be123c)' },
])

function onDockSelect(item: MyDockItem) {
  navigate(item.id)
  toast.info(`Dock 跳转：${item.title}`)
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
