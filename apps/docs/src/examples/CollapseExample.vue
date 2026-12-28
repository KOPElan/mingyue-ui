<template>
  <MyContainer flush max-width="32rem">
    <MyFlex direction="column" gap="md">
      <MyFlex align="center" justify="space-between">
        <MyText strong>备份选项</MyText>
        <MySwitch v-model="accordion" label="手风琴模式" />
      </MyFlex>
      <MyCollapse v-model="expanded" :items="items" :accordion="accordion">
        <template #default="{ item }">
          <MyFlex v-if="item.key === 'network'" direction="column">
            {{ item.content }}
            <MySwitch v-model="wifi" label="仅使用无线局域网" />
          </MyFlex>
          <template v-else>{{ item.content }}</template>
        </template>
      </MyCollapse>
    </MyFlex>
  </MyContainer>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { MyCollapse, MyContainer, MyFlex, MySwitch, MyText } from '@mingyue-ui/vue'

const accordion = ref(true)
const expanded = ref<(string | number)[]>(['network'])
const wifi = ref(true)
const items = [
  { key: 'network', title: '网络偏好', content: '限制大文件传输使用的网络。' },
  { key: 'history', title: '版本保留', content: '保留最近 7 次备份，超出后自动清理最早的版本。' },
  { key: 'recover', title: '恢复文件', content: '在历史记录中选择日期，打开快照并选择要恢复的文件。' },
  { key: 'team', title: '团队策略（只读）', disabled: true },
]
</script>
