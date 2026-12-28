<template>
  <MyContainer flush max-width="38rem">
    <MyFlex direction="column" :wrap="false" gap="lg">
      <MySwitch v-model="narrow" label="模拟窄窗口" />
      <MyContainer flush :max-width="narrow ? '16rem' : '100%'">
        <MyToolbar :actions="actions" label="批量管理" @select="last = $event.label">
          <strong>已选 3 项</strong>
          <template #end>
            <MyButton variant="primary" size="sm" @click="last = '分享'">分享</MyButton>
          </template>
        </MyToolbar>
      </MyContainer>
      <MyText role="status" size="label">{{ last ? '已选择「' + last + '」，仅作演示。' : '缩小宽度，次要操作会收入更多菜单。' }}</MyText>
    </MyFlex>
  </MyContainer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { MyButton, MyContainer, MyFlex, MySwitch, MyText, MyToolbar, type MyToolbarAction } from '@mingyue-ui/vue'
const narrow = ref(false)
const last = ref('')
const actions: MyToolbarAction[] = [
  { id: 'copy', label: '复制' }, { id: 'move', label: '移动到' },
  { id: 'download', label: '下载' }, { id: 'rename', label: '重命名', disabled: true },
  { id: 'delete', label: '删除', tone: 'danger' },
]
</script>
