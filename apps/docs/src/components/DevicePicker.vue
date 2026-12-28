<template>
  <MySegmented v-model="size" :options="devices" aria-label="预览尺寸">
    <template #item-icon="{ option }"><component :is="icons[option.value]" :size="16" /></template>
  </MySegmented>
</template>
<script setup lang="ts">
import { type Component } from 'vue'
import { Monitor, Smartphone, Tablet } from 'lucide-vue-next'
import { MySegmented } from '@mingyue-ui/vue'
const size = defineModel<string>({ required: true })
const devices = [
  { label: '桌面', value: '100%', ariaLabel: '桌面' },
  { label: '平板', value: '640px', ariaLabel: '平板' },
  { label: '手机', value: '375px', ariaLabel: '手机' },
]
const icons: Record<string, Component> = { '100%': Monitor, '640px': Tablet, '375px': Smartphone }
</script>
