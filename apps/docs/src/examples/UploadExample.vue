<template>
  <MyContainer flush max-width="32rem">
    <MyCard title="添加附件" subtitle="仅在浏览器中模拟上传，文件不会离开设备。">
      <template #extra><MyBadge tone="accent">{{ files.length }} / 3</MyBadge></template>
      <MyUpload v-model="files" multiple :limit="3" :max-size="5 * 1024 * 1024" :request="simulate"
        accept=".png,.jpg,.jpeg,.pdf,.txt" hint="PNG、JPG、PDF 或 TXT，每个不超过 5 MB" />
      <MyDivider />
      <MyFlex align="center" justify="space-between">
        <MySwitch v-model="fail" label="模拟下次失败" />
        <MyButton size="sm" variant="ghost" :disabled="!files.length" @click="files = []">清空列表</MyButton>
      </MyFlex>
    </MyCard>
  </MyContainer>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { MyBadge, MyButton, MyCard, MyContainer, MyDivider, MyFlex, MySwitch, MyUpload, type MyUploadRequest } from '@mingyue-ui/vue'

const files = ref<File[]>([])
const fail = ref(false)
// 仅用于本地预览。接入业务时可改用 action 属性，或提供自己的 request。
const simulate: MyUploadRequest = (_, { signal, onProgress }) => new Promise<void>((resolve, reject) => {
  const shouldFail = fail.value
  fail.value = false
  let progress = 0
  const timer = window.setInterval(() => {
    progress += 5
    onProgress(progress)
    if (shouldFail && progress === 45) {
      clearInterval(timer)
      reject(new Error('模拟失败'))
    } else if (progress === 100) {
      clearInterval(timer)
      resolve()
    }
  }, 130)
  signal.addEventListener('abort', () => {
    clearInterval(timer)
    reject(signal.reason)
  }, { once: true })
})
</script>
