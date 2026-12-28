<template>
  <MyContainer flush max-width="32rem">
    <MyList label="同步设置">
      <MyListItem title="自动备份" description="接入电源后同步新增照片">
        <template #icon><MyIcon :icon="CloudUpload" :size="21" /></template>
        <template #actions><MySwitch v-model="auto" aria-label="自动备份" /></template>
      </MyListItem>
      <MyListItem title="仅无线网络" :description="wifi ? '使用蜂窝网络时暂停' : '允许使用蜂窝网络'"
        clickable :disabled="!auto" @select="wifi = !wifi">
        <template #icon><MyIcon :icon="Wifi" :size="21" /></template>
        <template #actions><MySwitch v-model="wifi" :disabled="!auto" aria-label="仅无线网络" /></template>
      </MyListItem>
    </MyList>
  </MyContainer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { CloudUpload, Wifi } from 'lucide-vue-next'
import { MyContainer, MyIcon, MyList, MyListItem, MySwitch } from '@mingyue-ui/vue'
const auto = ref(true)
const wifi = ref(true)
</script>
