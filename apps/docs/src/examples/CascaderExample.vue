<template>
  <MyContainer flush max-width="26rem">
    <MyCard title="选择存储位置" subtitle="依次选择设备、存储池和目录。">
      <template #icon><MyIcon :icon="FolderOpen" :size="21" /></template>
      <MyForm @submit="confirm" @reset="path = []">
        <MyFormField v-slot="{ control }" label="目标目录" for-id="destination" name="directory" required>
          <MyCascader v-model="path" v-bind="control" :options="options" clearable placeholder="选择目录" />
        </MyFormField>
        <MyText v-if="result" role="status" size="label" tone="success">目录编号为 {{ result }}</MyText>
        <template #actions>
          <MyButton type="reset" variant="ghost">重置</MyButton>
          <MyButton type="submit" variant="primary">确认位置</MyButton>
        </template>
      </MyForm>
    </MyCard>
  </MyContainer>
</template>
<script setup lang="ts">
import { ref, watch } from 'vue'
import { FolderOpen } from 'lucide-vue-next'
import { MyButton, MyCard, MyCascader, MyContainer, MyForm, MyFormField, MyIcon, MyText, type MyCascaderOption } from '@mingyue-ui/vue'

const path = ref<(string | number)[]>([])
const result = ref('')
watch(path, () => { result.value = '' })
function confirm(data: FormData) { result.value = String(data.get('directory')) }
const options: MyCascaderOption[] = [
  { label: '家庭存储', value: 'home', children: [
    { label: '高速存储池', value: 'ssd', children: [
      { label: '工作资料', value: 0 }, { label: '相册', value: 1 },
    ] },
    { label: '归档池', value: 'archive', children: [{ label: '历史快照', value: 2 }] },
  ] },
  { label: '本机', value: 'local', children: [{ label: '下载', value: 3 }, { label: '文档', value: 4 }] },
  { label: '云端（离线）', value: 'cloud', disabled: true },
]
</script>
