<template>
  <MyContainer flush max-width="22rem">
    <MyCard title="动画时长">
      <template #extra><MyBadge tone="accent">{{ duration == null ? '未设置' : duration + ' 秒' }}</MyBadge></template>
      <MyFormField v-slot="{ control }" for-id="duration" label="秒数"
        hint="每次调整 0.1 秒，范围为 0 到 2 秒。">
        <MyInputNumber v-model="duration" v-bind="control" :step="0.1" :min="0" :max="2"
          :disabled="disabled" :readonly="readonly" :controls="controls" />
      </MyFormField>
      <MyDivider />
      <MyFlex gap="md">
        <MyCheckbox v-model="controls" label="步进按钮" />
        <MyCheckbox v-model="readonly" label="只读" />
        <MyCheckbox v-model="disabled" label="禁用" />
      </MyFlex>
    </MyCard>
  </MyContainer>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { MyBadge, MyCard, MyCheckbox, MyContainer, MyDivider, MyFlex, MyFormField, MyInputNumber } from '@mingyue-ui/vue'

const duration = ref<number | null>(0.3)
const controls = ref(true)
const disabled = ref(false)
const readonly = ref(false)
</script>
