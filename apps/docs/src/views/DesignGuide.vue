<template>
  <div class="my-article">
    <template v-if="page === 'overview'">
      <section v-for="group in catalog" :key="group.id">
        <h2>{{ group.label }}</h2>
        <div class="my-tile-grid">
          <a v-for="doc in group.docs" :key="doc.id" :href="'#/' + doc.id" class="my-card-link">
            <strong>{{ doc.title }}</strong><small>{{ doc.vueNames?.join(' · ') || doc.subtitle }}</small>
          </a>
        </div>
      </section>
    </template>
    <template v-else-if="page === 'foundations'">
      <h2>色彩与层次</h2>
      <p>画布承载内容，强调色标记操作和选中状态。点击顶栏的太阳或月亮可验证另一套主题。</p>
      <div class="my-tile-grid">
        <div v-for="(label, token) in colors" :key="token" class="my-card-link">
          <i class="my-sample" :style="{ background: 'var(--my-' + token + ')' }" />
          {{ label }}<small>--my-{{ token }}</small>
        </div>
      </div>
      <h2>间距与圆角</h2>
      <p>以 4px 为间距单位。相邻操作使用 8px，卡片内边距 16px，页面留白由 --my-page-gap 在 16px 和 24px 间切换。</p>
      <div class="my-tile-grid">
        <div v-for="(radius, i) in ['sm','md','lg','xl']" :key="radius" class="my-card-link">
          <i class="my-sample" :style="{ borderRadius: 'var(--my-radius-' + radius + ')', background: 'var(--my-accent-soft-bg)' }" />
          {{ 8 + 4 * i }}px<small>--my-radius-{{ radius }}</small>
        </div>
      </div>
      <h2>材质与阴影</h2>
      <p>长列表使用无模糊的 MyPanel。独立浮层使用 MyDrawer 或 MyModal，阴影由 --my-lg-shadow 统一控制。遮罩只压暗背景，避免叠加模糊。</p>
      <h2>触控与动效</h2>
      <p>触控目标至少 44px。抽屉以 220ms 从对应边缘进入，系统启用减少动态效果后直接呈现。</p>
      <a class="my-navbar-link" href="#/responsive">查看响应式布局 →</a>
    </template>
    <template v-else-if="page === 'responsive'">
      <h2>视口断点</h2>
      <p>useBreakpoint 返回只读响应式值，视口严格小于指定断点时为 true。下表按默认根字号 16px 换算。</p>
      <div class="my-tile-grid">
        <div v-for="(value, name) in breakpoints" :key="name" class="my-card-link">
          <strong>{{ name }} · {{ value }}</strong><small>{{ parseInt(value) * 16 }}px · {{ states[name].value ? '低于断点' : '达到断点' }}</small>
        </div>
      </div>
      <h2>容器查询</h2>
      <p>拖动滑块模拟应用窗口缩放。容器窄于 40rem 时网格变为单列，实际宽度受当前文档区限制。</p>
      <label class="my-stack">容器上限 {{ width }}px<MyRange v-model="width" :min="240" :max="1080" /></label>
      <div class="my-responsive" :style="{ maxWidth: width + 'px' }">
        <div class="my-auto-grid">
          <div v-for="name in ['处理器','存储空间']" :key="name" class="my-card-link">{{ name }}</div>
        </div>
      </div>
      <MyCodeBlock language="html" :code="grid" />
      <h2>安全区域</h2>
      <p>启用 viewport-fit=cover 后，使用 .my-safe-area 避开刘海及底部手势区。抽屉自动取安全区与 --my-drawer-gap 的较大值。全屏页面可用 100dvh 跟随浏览器工具栏。</p>
      <h2>触控与滚动</h2>
      <p>窄屏和粗指针设备可用 .my-touch-target 扩大按钮。自定义浮层可以调用 useScrollLock(open)，所有浮层关闭后恢复原始滚动设置。</p>
      <a class="my-navbar-link" href="#/mobile-navigation">查看导航适配示例 →</a>
    </template>
    <template v-else-if="page === 'page-layout'">
      <h2>页面布局</h2>
      <p>文档站使用 MyPageLayout 放置目录、正文和页内导航。宽度低于 75rem 时隐藏右栏，低于 64rem 时隐藏左栏。窄屏下可从顶栏打开 MyDrawer。</p>
      <MyCodeBlock language="vue" :code="layoutCode" />
      <h2>预览面板</h2>
      <MyPreview title="容器宽度" :max-width="width + 'px'">
        <template #actions><MyBadge>{{ width }}px</MyBadge></template>
        <MyRange v-model="width" :min="240" :max="1080" aria-label="预览宽度" />
        <template #footer>拖动滑块，限制内容的最大宽度。<MyButton size="sm" @click="width = 800">重置</MyButton></template>
      </MyPreview>
      <MyCodeBlock language="vue" :code="previewCode" />
      <h2>插槽与属性</h2>
      <p>MyPageLayout 支持 title、subtitle、description。header 可替换整组标题，也可以分别传入 breadcrumb 和 actions。左右插槽是 rail 和 aside。</p>
      <p>MyPreview 支持 title、description、maxWidth、height 与 image。用 icon、actions 或 header 自定义标题区，footer 放操作，extra 放示例代码。图片模式允许在定位容器中挂载局部浮层。</p>
    </template>
    <template v-else>
      <h2>导航切换</h2>
      <p>当前处于{{ narrow ? '窄屏抽屉模式' : '宽屏常驻模式' }}。断点为 64rem，宽屏也可单独体验抽屉。</p>
      <div class="my-raised my-row my-inset">
        <MySidebar v-if="!narrow" width="180px">
          <MyNavList v-model="active" :items="items" />
        </MySidebar>
        <div class="my-stack">
          <MyButton variant="soft" @click="open = true"><Menu :size="16" />打开示例导航</MyButton>
          <p>当前栏目 · {{ items.find(item => item.id === active)?.label }}</p>
        </div>
      </div>
      <MyDrawer v-model:open="open" title="系统设置" side="left" width="304px" close-label="关闭导航">
        <MyNavList v-model="active" :items="items" @select="open = false" />
      </MyDrawer>
      <h2>侧栏与抽屉</h2>
      <p>MySidebar 负责工作区内的常驻和紧凑布局。页面级窄屏导航使用 MyDrawer。两处复用 MyNavList 和选中状态，缩放到桌面时关闭浮层。</p>
      <MyCodeBlock language="vue" :code="navigation" />
    </template>
  </div>
</template>
<script setup lang="ts">
import { ref, watch } from 'vue'
import { Menu } from 'lucide-vue-next'
import { MyBadge, MyPreview, breakpoints, useBreakpoint, MyButton, MyCodeBlock, MyDrawer, MyNavList, MyRange, MySidebar } from '@mingyue-ui/vue'
import { DOC_GROUPS, DOC_PAGES } from '../data/docPages'
defineProps<{ page: string }>()
const catalog = DOC_GROUPS.slice(2, -1).map(group => ({ ...group, docs: DOC_PAGES.filter(doc => doc.group === group.id) }))
const colors = { bg: '页面', 'canvas-bg': '画布', fg: '正文', 'fg-muted': '次要文字', 'accent-top': '强调', 'success-text': '成功', 'warning-text': '警告', 'danger-text': '危险' }
const states = { sm: useBreakpoint('sm'), md: useBreakpoint('md'), lg: useBreakpoint('lg'), xl: useBreakpoint('xl') }
const narrow = states.lg
const width = ref(800)
const layoutCode = `<MyPageLayout title="账户设置" description="个人账户与安全">
  <template #rail><MyNavList :items="sections" /></template>
  <MyPanel>个人信息</MyPanel>
  <template #aside>帮助与支持</template>
</MyPageLayout>`
const previewCode = `<MyPreview title="容器宽度" :max-width="width + 'px'">
  <template #actions><MyBadge>{{ width }}px</MyBadge></template>
  <MyRange v-model="width" :min="240" :max="1080" />
  <template #footer><MyButton @click="width = 800">重置</MyButton></template>
</MyPreview>`
const grid = `<div class="my-responsive">
  <div class="my-auto-grid">
    <div class="my-card-link">处理器</div>
    <div class="my-card-link">存储空间</div>
  </div>
</div>`
const open = ref(false)
const active = ref('0')
const items = ['系统中心','门户设置','账户设置','应用设置','Agent Hub 设置','图标设置','商店设置','更新与备份'].map((label,i) => ({ id: String(i), label }))
watch(narrow, () => { open.value = false })
const navigation = `<script setup>
import { ref, watch } from 'vue'
import { useBreakpoint, MySidebar, MyDrawer, MyNavList, MyButton } from '@mingyue-ui/vue'
const narrow = useBreakpoint('lg')
const open = ref(false)
const active = ref('home')
const items = [{ id: 'home', label: '系统中心' }, { id: 'account', label: '账户设置' }]
watch(narrow, () => { open.value = false })
<\/script>
<template>
  <MySidebar v-if="!narrow">
    <MyNavList v-model="active" :items="items" />
  </MySidebar>
  <MyButton v-else @click="open = true">打开导航</MyButton>
  <MyDrawer v-model:open="open" title="系统设置" side="left" width="304px">
    <MyNavList v-model="active" :items="items" @select="open = false" />
  </MyDrawer>
</template>`
</script>
