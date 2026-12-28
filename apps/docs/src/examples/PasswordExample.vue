<template>
  <MyContainer flush max-width="36rem">
    <MyForm layout="horizontal">
      <MyFormField for-id="sample-host" label="访问地址">
        <MyInputGroup>
          <template #prefix>https://</template>
          <MyInput id="sample-host" v-model="host" />
          <template #suffix>.example</template>
        </MyInputGroup>
      </MyFormField>
      <MyFormField v-slot="{ control }" for-id="sample-pass" label="访问密码" hint="请用虚构内容体验。示例强度仅按长度计算。">
        <MyPasswordInput v-model="password" v-bind="control" autocomplete="new-password"
          placeholder="输入示例密码" :strength="Math.min(100, password.length * 8)" />
      </MyFormField>
    </MyForm>
  </MyContainer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { MyContainer, MyForm, MyFormField, MyInput, MyInputGroup, MyPasswordInput } from '@mingyue-ui/vue'
const password = ref('')
const host = ref('photos')
</script>
