<template>
  <MyContainer flush max-width="30rem">
    <MyFlex direction="column" :wrap="false" gap="lg">
      <MySwitch v-model="busy" label="模拟同步中" />
      <MyLoading :active="busy" label="正在同步照片">
        <MyCard title="家庭相册" subtitle="今天 09:42 更新 · 126 张照片">
          <MyButton size="sm" @click="busy = true">重新同步</MyButton>
        </MyCard>
      </MyLoading>
      <MySkeleton v-if="busy" kind="card" />
      <MyList v-else label="同步设备">
        <MyListItem title="客厅的平板" description="已同步全部照片" />
      </MyList>
    </MyFlex>
  </MyContainer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { MyButton, MyCard, MyContainer, MyFlex, MyList, MyListItem, MyLoading, MySkeleton, MySwitch } from '@mingyue-ui/vue'
const busy = ref(true)
</script>
