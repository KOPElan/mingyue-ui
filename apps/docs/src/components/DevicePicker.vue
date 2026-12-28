<template>
  <div class="choices" role="group" aria-label="预览尺寸">
    <button v-for="device in devices" :key="device.name" :title="device.name" :aria-label="device.name"
      :aria-pressed="size === device.width" @click="size = device.width">
      <component :is="device.icon" :size="17" />
    </button>
  </div>
</template>
<script setup lang="ts">
import { Monitor, Smartphone, Tablet } from 'lucide-vue-next'
const size = defineModel<string>({ required: true })
const devices = [
  { name: '桌面', width: '100%', icon: Monitor },
  { name: '平板', width: '640px', icon: Tablet },
  { name: '手机', width: '375px', icon: Smartphone },
]
</script>
