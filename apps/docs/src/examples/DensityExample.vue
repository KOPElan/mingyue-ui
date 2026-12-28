<template>
  <MyContainer flush max-width="32rem">
    <MyFlex direction="column" :wrap="false" gap="lg">
      <MySegmented v-model="density" :options="options" size="sm" />
      <MyList :data-my-density="density" label="界面密度">
        <MyListItem v-for="item in devices" :key="item" :title="item"
          :description="online.includes(item) ? '已连接' : '离线'">
          <template #actions>
            <MyButton @click="toggle(item)">{{ online.includes(item) ? '断开' : '连接' }}</MyButton>
          </template>
        </MyListItem>
      </MyList>
    </MyFlex>
  </MyContainer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { MyButton, MyContainer, MyFlex, MyList, MyListItem, MySegmented } from '@mingyue-ui/vue'
const density = ref('default')
const options = [{ label: '紧凑', value: 'compact' }, { label: '标准', value: 'default' }, { label: '宽松', value: 'comfortable' }]
const devices = ['客厅音箱', '书房电脑', '随身平板']
const online = ref(devices.slice(0, 2))
function toggle(item: string) {
  online.value = online.value.includes(item) ? online.value.filter(name => name !== item) : [...online.value, item]
}
</script>
