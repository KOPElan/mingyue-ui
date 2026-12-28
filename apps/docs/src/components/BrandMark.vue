<template>
  <img :src="theme === 'light' ? light : dark" :width="size" :height="size" alt="">
</template>

<script setup lang="ts">
import dark from '../../../brand/mingyue.svg'
import light from '../../../brand/mingyue-light.svg'

defineProps<{ theme: string; size: number }>()
</script>
