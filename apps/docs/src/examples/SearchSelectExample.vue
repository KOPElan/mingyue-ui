<template>
  <MyContainer flush max-width="26rem">
    <MyCard title="备份位置" subtitle="输入名称或关键词，试试搜索 nas。">
      <template #icon><MyIcon :icon="HardDrive" :size="22" /></template>
      <MyForm @submit="save" @reset="target = null">
        <MyFormField v-slot="{ control }" name="disk" for-id="target-disk" label="目标磁盘" required>
          <MySearchSelect v-model="target" v-bind="control" :options="disks" clearable placeholder="搜索磁盘">
            <template #option="{ option }">
              <MyIcon :icon="option.value === 0 ? HardDrive : Server" /> {{ option.label }}
            </template>
          </MySearchSelect>
        </MyFormField>
        <MyText v-if="saved" size="label" tone="success" role="status">{{ saved }}</MyText>
        <template #actions>
          <MyButton type="reset" variant="ghost">重置</MyButton>
          <MyButton type="submit" variant="primary">确认选择</MyButton>
        </template>
      </MyForm>
    </MyCard>
  </MyContainer>
</template>
<script setup lang="ts">
import { ref, watch } from 'vue'
import { HardDrive, Server } from 'lucide-vue-next'
import { MyButton, MyCard, MyContainer, MyForm, MyFormField, MyIcon, MySearchSelect, MyText, type MySearchOption } from '@mingyue-ui/vue'

const disks: MySearchOption[] = [
  { label: '本机磁盘', value: 0, keywords: ['local', 'ssd'] },
  { label: '家庭存储', value: 1, keywords: ['nas', 'home'] },
  { label: '异地存储（离线）', value: 2, keywords: ['nas'], disabled: true },
  { label: '影像归档', value: 3, keywords: ['nas', 'photos'] },
]
const target = ref<number | string | null>(null)
const saved = ref('')
watch(target, () => { saved.value = '' })
function save(data: FormData) { saved.value = '已选择磁盘编号 ' + data.get('disk') }
</script>
