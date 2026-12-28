<template>
  <div class="my-article">
    <MyPreview content-density="default" title="容器与网格">
      <template #icon><MySquircleIcon size="sm" surface="blue"><LayoutGrid :size="16" /></MySquircleIcon></template>
      <template #actions>
        <MySegmented v-model="mode" aria-label="列宽策略" :options="modes" />
      </template>
      <MyContainer flush :max-width="width + 'px'">
        <MyGrid :columns="columns" min-column-width="11rem" :gap="gap">
          <MyCard v-for="tile in tiles" :key="tile.name" padding="sm">
            <MyFlex align="center" gap="sm">
              <MySquircleIcon :surface="tile.surface" size="sm"><component :is="tile.icon" :size="17" /></MySquircleIcon>
              <span class="my-sm my-semibold">{{ tile.name }}</span>
            </MyFlex>
            <strong class="my-stat-value">{{ tile.value }}%</strong>
            <MyProgress :value="tile.value" :tone="tile.tone" :aria-label="tile.name" />
          </MyCard>
        </MyGrid>
      </MyContainer>
      <template #footer>
        <label class="my-stack my-flexible my-sm">容器上限 {{ width }}px
          <MyRange v-model="width" :min="220" :max="1120" :step="10" aria-label="容器上限" />
        </label>
        <MySelect v-model="gap" class="my-inline-field" aria-label="卡片间距">
          <option value="sm">间距 8px</option><option value="md">间距 16px</option><option value="xl">间距 24px</option>
        </MySelect>
        <MyButton size="sm" @click="reset">重置</MyButton>
      </template>
    </MyPreview>
    <p class="my-offset">{{ mode === 'auto' ? '每列至少 11rem，空间不够时自动换行。' : '默认单列。容器达到 40rem 时切换为两列，达到 48rem 时切换为三列。' }} 实际宽度受正文区限制。</p>
    <MyCodeBlock language="vue" :code="gridCode" />
    <h2>弹性布局</h2>
    <p>MyFlex 默认按行排列并允许换行。用 justify 分配主轴空间，用 align 设置交叉轴对齐。选择一项查看按钮位置。</p>
    <MyPreview content-density="default" title="操作栏">
      <template #actions><MySegmented v-model="alignment" aria-label="操作对齐" :options="positions" /></template>
      <MyFlex :justify="alignment" align="center">
        <MyButton @click="alignment = 'end'">重置</MyButton>
        <MyButton variant="primary" @click="toast.info('示例操作 · ' + positions.find(item => item.value === alignment)?.label)">应用布局</MyButton>
      </MyFlex>
      <template #extra><MyCodeBlock language="vue" :code="flexCode" /></template>
    </MyPreview>
    <h2>独立滚动区</h2>
    <p>列表滚动到边缘时，外部页面保持原位。可用 Tab 聚焦，方向键或 Page Down 浏览。label 为辅助技术提供区域名称。</p>
    <MyPanel class="my-inset">
      <MyScrollArea label="示例目录" max-height="10rem">
        <MyFlex direction="column" :wrap="false">
          <a v-for="item in sections" :key="item.id" class="my-navbar-link" :href="'#/' + item.id">
            <BookOpen :size="16" />{{ item.title }}
          </a>
        </MyFlex>
      </MyScrollArea>
    </MyPanel>
    <MyCodeBlock language="vue" :code="scrollCode" />
    <h2>组件参数</h2>
    <DocApiTable :props="meta.props" />
  </div>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue'
import { BookOpen, Cpu, Database, HardDrive, LayoutGrid } from 'lucide-vue-next'
import {
  MyButton, MyCard, MyCodeBlock, MyContainer, MyFlex, MyGrid, MyPanel, MyPreview, MyProgress,
  MyRange, MyScrollArea, MySegmented, MySelect, MySquircleIcon, useToast, type MyLayoutGap,
} from '@mingyue-ui/vue'
import DocApiTable from '../components/DocApiTable.vue'
import { DOC_PAGES, type DocPageMeta } from '../data/docPages'

defineProps<{ meta: DocPageMeta }>()
const toast = useToast()
const sections = DOC_PAGES.filter(doc => ['layout', 'navigation', 'mobile'].includes(doc.group))
const modes = [{ label: '自动填充', value: 'auto' }, { label: '断点换列', value: 'fixed' }]
const positions = [{ label: '靠左', value: 'start' }, { label: '两端', value: 'space-between' }, { label: '靠右', value: 'end' }]
const tiles = [
  { icon: Cpu, name: '处理器', value: 26, surface: 'blue', tone: 'accent' },
  { icon: Database, name: '内存', value: 54, surface: 'emerald', tone: 'success' },
  { icon: HardDrive, name: '存储', value: 73, surface: 'amber', tone: 'warning' },
] as const
const alignment = ref<'start' | 'end' | 'space-between'>('end')
const width = ref(960)
const mode = ref('auto')
const gap = ref<MyLayoutGap>('md')
const columns = computed(() => mode.value === 'auto' ? undefined : { base: 1, sm: 2, md: 3 })
function reset() {
  width.value = 960
  gap.value = 'md'
  mode.value = 'auto'
  alignment.value = 'end'
}
const gridCode = computed(() => `<MyContainer flush max-width="${width.value}px">
  <MyGrid ${columns.value ? ':columns="{ base: 1, sm: 2, md: 3 }"' : 'min-column-width="11rem"'} gap="${gap.value}">
    <MyCard v-for="name in ['处理器', '内存', '存储']" :key="name">{{ name }}</MyCard>
  </MyGrid>
</MyContainer>`)
const flexCode = computed(() => `<MyFlex justify="${alignment.value}" align="center">
  <MyButton>重置</MyButton>
  <MyButton variant="primary">应用布局</MyButton>
</MyFlex>`)
const scrollCode = `<MyScrollArea label="示例目录" max-height="10rem">
  <MyNavList :items="items" />
</MyScrollArea>`
</script>
