<template>
  <MyContainer flush max-width="28rem">
    <MyCard title="同步目录" subtitle="勾选文件夹可批量选择其中的文件。">
      <template #extra><MyBadge tone="accent">已选 {{ checked.length }}</MyBadge></template>
      <MyTree v-model="current" v-model:checked-keys="checked" v-model:expanded-keys="expanded"
        :nodes="nodes" label="同步目录" checkable>
        <template #icon="{ node, expanded }">
          <MyText :tone="node.children ? 'accent' : 'muted'">
            <MyIcon :icon="node.children ? (expanded ? FolderOpen : Folder) : FileText" />
          </MyText>
        </template>
      </MyTree>
      <MyDivider />
      <MyFlex justify="space-between">
        <MyButton variant="ghost" size="sm" @click="expanded = expanded.length ? [] : ['docs', 'work', 'media']">
          {{ expanded.length ? '全部折叠' : '全部展开' }}
        </MyButton>
        <MyButton size="sm" :disabled="!checked.length" @click="checked = []">清空选择</MyButton>
      </MyFlex>
    </MyCard>
  </MyContainer>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { Folder, FolderOpen, FileText } from 'lucide-vue-next'
import { MyBadge, MyButton, MyCard, MyContainer, MyDivider, MyFlex, MyIcon, MyText, MyTree, type MyTreeKey, type MyTreeNode } from '@mingyue-ui/vue'

const nodes: MyTreeNode[] = [
  { key: 'docs', label: '文档', children: [
    { key: 'work', label: '工作资料', children: [
      { key: 0, label: '产品手册.pdf' },
      { key: 1, label: '设计规范.md' },
    ] },
    { key: 2, label: '读书笔记.md' },
    { key: 3, label: '私密文档（锁定）', disabled: true },
  ] },
  { key: 'media', label: '相册', children: [
    { key: 4, label: '海岸日记.jpg' },
    { key: 5, label: '山间日落.jpg' },
  ] },
]
const current = ref<MyTreeKey | null>('work')
const checked = ref<MyTreeKey[]>([0])
const expanded = ref<MyTreeKey[]>(['docs', 'work'])
</script>
