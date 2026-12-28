<template>
  <MyContainer flush max-width="34rem">
    <MyCard title="备份计划" subtitle="仅预览，不创建任务。">
      <template #icon><MyIcon :icon="CalendarClock" :size="22" /></template>
      <MySwitch v-model="native" label="优先使用浏览器校验" />
      <MyForm :key="String(native)" :native-validation="native" :validator="validate" @submit="preview" @reset="reset">
        <MyFormField v-slot="{ control }" for-id="plan-name" name="plan" label="计划名称"
          hint="输入 2 到 24 个字符。" required>
          <MyInput v-model="plan" v-bind="control" placeholder="例如，每日相册备份" />
        </MyFormField>
        <MyGrid min-column-width="12rem">
          <MyFormField v-slot="{ control }" for-id="plan-period" name="period" label="执行频率">
            <MySelect v-model="period" v-bind="control">
              <option>每天</option><option>每周</option><option>每月</option>
            </MySelect>
          </MyFormField>
          <MyFormField v-slot="{ control }" for-id="plan-copies" name="copies"
            label="保留份数" hint="可保留 1 到 30 份。" required>
            <MyInputNumber v-model="copies" v-bind="control" :min="1" :max="30" />
          </MyFormField>
        </MyGrid>
        <MyDivider />
        <MyText v-if="result" role="status" tone="success" size="label">
          <MyIcon :icon="CircleCheck" /> {{ result }}
        </MyText>
        <template #actions>
          <MyButton type="reset" variant="ghost">重置</MyButton>
          <MyButton type="submit" variant="primary">预览计划</MyButton>
        </template>
      </MyForm>
    </MyCard>
  </MyContainer>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { CalendarClock, CircleCheck } from 'lucide-vue-next'
import {
  MySwitch, MyButton, MyCard, MyContainer, MyDivider, MyForm, MyFormField, MyGrid,
  MyIcon, MyInput, MyInputNumber, MySelect, MyText, type MyFormErrors,
} from '@mingyue-ui/vue'

const native = ref(false)
const plan = ref('')
const period = ref('每天')
const copies = ref<number | null>(7)
const result = ref('')
watch([plan, period, copies], () => { result.value = '' })

function validate(data: FormData) {
  const errors: MyFormErrors = {}
  const length = Array.from(String(data.get('plan')).trim()).length
  const count = Number(data.get('copies'))
  if (length < 2 || length > 24) errors.plan = '请输入 2 到 24 个字符的计划名称。'
  if (!Number.isInteger(count) || count < 1 || count > 30) errors.copies = '请输入 1 到 30 之间的整数。'
  return errors
}
function preview(data: FormData) {
  result.value = String(data.get('plan')).trim() + ' · ' + data.get('period') + '执行，保留最近 ' + data.get('copies') + ' 份。'
}
function reset() {
  plan.value = ''
  period.value = '每天'
  copies.value = 7
  result.value = ''
}
</script>
