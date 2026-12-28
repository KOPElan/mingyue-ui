<template>
  <MyContainer flush max-width="33rem">
    <MyCard title="维护窗口" subtitle="日期和时间均按本地时间显示。">
      <template #icon><MyIcon :icon="CalendarClock" :size="22" /></template>
      <MyForm @submit="confirmed = true">
        <MyFormField v-slot="{ control }" label="开始时间" name="start" for-id="maintenance" required>
          <MyDatePicker v-model="start" v-bind="control" type="datetime-local" clearable picker-label="选择开始时间" />
        </MyFormField>
        <MyGrid min-column-width="12rem">
          <MyFormField v-slot="{ control }" label="结束日期" name="end" for-id="end-date"
            :hint="start ? '最早可选 ' + start.slice(0, 10) : ''">
            <MyDatePicker v-model="end" v-bind="control" :min="start.slice(0, 10)" picker-label="选择结束日期" />
          </MyFormField>
          <MyFormField v-slot="{ control }" label="提醒时间" name="remind" for-id="remind-time">
            <MyDatePicker v-model="remind" v-bind="control" type="time" picker-label="选择提醒时间" />
          </MyFormField>
        </MyGrid>
        <template #actions>
          <MyText v-if="confirmed" role="status" tone="success" size="label">时间有效</MyText>
          <MyButton type="submit" variant="primary">校验时间</MyButton>
        </template>
      </MyForm>
    </MyCard>
  </MyContainer>
</template>
<script setup lang="ts">
import { ref, watch } from 'vue'
import { CalendarClock } from 'lucide-vue-next'
import { MyButton, MyCard, MyContainer, MyDatePicker, MyForm, MyFormField, MyGrid, MyIcon, MyText } from '@mingyue-ui/vue'

const now = new Date()
const today = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-')
const start = ref(today + 'T09:00')
const end = ref(today)
const remind = ref('08:30')
const confirmed = ref(false)
watch([start, end, remind], () => { confirmed.value = false })
</script>
