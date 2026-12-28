<template>
  <MyResponsiveNav v-model:open="open" external-trigger title="文档目录" collapsible variant="solid" aria-label="文档分类" :model-value="current.id" :groups="groups"
    @select="item => emit('select', item.id)">
    <template #group-icon="{ group }"><component :is="icons[group.id!]" :size="18" /></template>
    <template #item-icon="{ item }"><component :is="pageIcons[item.id] || FileText" :size="16" /></template>
  </MyResponsiveNav>
</template>
<script setup lang="ts">
import type { Component } from 'vue'
import { MyResponsiveNav } from '@mingyue-ui/vue'
import {
  BookOpen, Palette, Box, LayoutGrid, Compass, SquarePen, Database, Layers, CircleCheck, Smartphone,
  Monitor, Wrench, FileText, PanelLeft, AppWindow, CircleHelp, Command, MessageSquare, Info,
} from 'lucide-vue-next'
import { DOC_GROUPS, DOC_PAGES, type DocPageMeta } from '../data/docPages'

const open = defineModel<boolean>('open', { required: true })
defineProps<{ current: DocPageMeta }>()
const emit = defineEmits<{ select: [id: string] }>()
const icons: Record<string, Component> = {
  guide: BookOpen, design: Palette, basic: Box, layout: LayoutGrid, navigation: Compass, form: SquarePen,
  data: Database, overlay: Layers, feedback: CircleCheck, mobile: Smartphone, desktop: Monitor, tools: Wrench,
}
const pageIcons: Record<string, Component> = {
  drawer: PanelLeft, modal: AppWindow, 'confirm-dialog': CircleHelp, 'command-palette': Command,
  'popover-menu': MessageSquare, tooltip: Info,
}
const groups = DOC_GROUPS.map(group => ({
  ...group,
  items: DOC_PAGES.filter(page => page.group === group.id)
    .map(page => ({ id: page.id, label: page.title, href: '#/' + page.id })),
}))
</script>
