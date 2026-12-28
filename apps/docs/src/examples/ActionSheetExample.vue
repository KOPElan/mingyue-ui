<template>
  <MyContainer flush max-width="26rem">
    <MyCard title="海岸日记.jpg" subtitle="家庭相册 · 3.2 MB">
      <template #icon><MyIcon :icon="Image" :size="23" /></template>
      <MyButton variant="primary" @click="open = true"><MyIcon :icon="Ellipsis" /> 更多操作</MyButton>
      <MyText size="caption" tone="muted" role="status">{{ message }}</MyText>
    </MyCard>
    <MyActionSheet v-model:open="open" title="海岸日记.jpg" :actions="actions"
      @select="item => message = '已选择「' + item.label + '」'" @cancel="message = '已取消操作'">
      <template #icon="{ action }"><MyIcon :icon="icons.get(action.key)" :size="20" /></template>
    </MyActionSheet>
  </MyContainer>
</template>
<script setup lang="ts">
import { ref, type Component } from 'vue'
import { Ellipsis, FolderInput, Image, Link, Share2, Trash2 } from 'lucide-vue-next'
import { MyActionSheet, MyButton, MyCard, MyContainer, MyIcon, MyText, type MySheetAction } from '@mingyue-ui/vue'

const open = ref(false)
const message = ref('仅演示操作选择，不会修改文件。')
const actions: MySheetAction[] = [
  { key: 'share', label: '分享照片', description: '生成有效期为 7 天的访问链接' },
  { key: 'copy', label: '复制路径' },
  { key: 'move', label: '移动到团队空间', disabled: true },
  { key: 'remove', label: '移到回收站', danger: true },
]
const icons = new Map<string | number, Component>([
  ['share', Share2], ['copy', Link], ['move', FolderInput], ['remove', Trash2],
])
</script>
