<template>
  <nav class="catalog" aria-label="文档分类">
    <div v-for="group in DOC_GROUPS" :key="group.id" class="catalog-section">
      <button :aria-expanded="expanded.has(group.id)" @click="toggle(group.id)">
        <component :is="icons[group.id]" :size="18" />
        {{ group.label }}
        <ChevronDown :size="16" class="caret" />
      </button>
      <div v-if="expanded.has(group.id)" class="catalog-links">
        <a v-for="page in DOC_PAGES.filter(p => p.group === group.id)" :key="page.id"
          :href="'#/' + page.id" :aria-current="page.id === current.id ? 'page' : undefined"
          @click.prevent="emit('select', page.id)">
          <component :is="pageIcons[page.id] || FileText" :size="15" />
          {{ page.title }}<span v-if="page.id === 'drawer'">Drawer</span>
        </a>
      </div>
    </div>
  </nav>
</template>
<script setup lang="ts">
import { reactive, watch, type Component } from 'vue'
import {
  BookOpen, Palette, Box, LayoutGrid, Compass, SquarePen, Database, Layers, CircleCheck, Smartphone,
  Monitor, Wrench, ChevronDown, FileText, PanelLeft, AppWindow, CircleHelp, Command, MessageSquare, Info,
} from 'lucide-vue-next'
import { DOC_GROUPS, DOC_PAGES, type DocPageMeta, type DocGroupId } from '../data/docPages'

const props = defineProps<{ current: DocPageMeta }>()
const emit = defineEmits<{ select: [id: string] }>()
const icons = {
  guide: BookOpen, design: Palette, basic: Box, layout: LayoutGrid, navigation: Compass, form: SquarePen,
  data: Database, overlay: Layers, feedback: CircleCheck, mobile: Smartphone, desktop: Monitor, tools: Wrench,
}
const pageIcons: Record<string, Component> = {
  drawer: PanelLeft, modal: AppWindow, 'confirm-dialog': CircleHelp, 'command-palette': Command,
  'popover-menu': MessageSquare, tooltip: Info,
}
const expanded = reactive(new Set<DocGroupId>())
watch(() => props.current, page => expanded.add(page.group), { immediate: true })
function toggle(id: DocGroupId) {
  if (expanded.has(id)) expanded.delete(id)
  else expanded.add(id)
}
</script>
