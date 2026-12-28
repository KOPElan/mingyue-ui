<template>
  <MyResult :status="done ? 'success' : 'error'" :title="done ? '备份完成' : '连接中断'"
    :description="done ? '已将 126 张照片保存到家庭存储。' : '已保存上传进度，可以继续备份剩余的 8 张照片。'">
    <template #icon><MyIcon :icon="done ? CircleCheck : WifiOff" :size="28" /></template>
    <template #actions>
      <MyButton :variant="done ? 'secondary' : 'primary'" @click="done = !done">
        {{ done ? '模拟中断' : '继续备份' }}
      </MyButton>
    </template>
  </MyResult>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { CircleCheck, WifiOff } from 'lucide-vue-next'
import { MyButton, MyIcon, MyResult } from '@mingyue-ui/vue'
const done = ref(true)
</script>
