<template>
  <MyContainer flush max-width="38rem">
    <MyFlex direction="column" :wrap="false" gap="lg">
      <MySteps v-model="current" :items="items" clickable label="备份设置" />
      <MyCard :title="items[current].title" :subtitle="instructions[current]">
        <MyFlex align="center" justify="space-between">
          <MyButton size="sm" :disabled="current === 0" @click="current--">上一步</MyButton>
          <MyButton size="sm" variant="primary" @click="current = (current + 1) % items.length">
            {{ current === items.length - 1 ? '重新开始' : '下一步' }}
          </MyButton>
        </MyFlex>
      </MyCard>
    </MyFlex>
  </MyContainer>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { MyButton, MyCard, MyContainer, MyFlex, MySteps } from '@mingyue-ui/vue'

const current = ref(1)
const items = [
  { key: 'source', title: '选择目录', description: '家庭相册' },
  { key: 'schedule', title: '设置计划', description: '每天 09:00' },
  { key: 'review', title: '确认配置', description: '保留 7 份' },
]
const instructions = ['将家庭相册作为备份来源。', '每天上午九点备份新增和修改过的文件。', '已完成配置预览，不会创建实际任务。']
</script>
