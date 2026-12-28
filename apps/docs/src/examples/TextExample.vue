<template>
  <MyContainer flush max-width="30rem">
    <MyCard>
      <MyFlex align="center">
        <MyText tone="accent" strong size="label"><MyIcon :icon="Cloud" /> 云端相册</MyText>
        <MyDivider vertical />
        <MyText tone="muted" size="caption">刚刚更新</MyText>
      </MyFlex>
      <MyText as="h3" size="section" strong>海岸日记</MyText>
      <MyText as="p">把今天的照片同步到所有设备。</MyText>
      <MyDivider align="start" label="同步记录" />
      <MyText v-for="row in rows" :key="row.title" :tone="row.tone" size="label">
        <MyIcon :icon="row.icon" /> {{ row.title }}
      </MyText>
    </MyCard>
  </MyContainer>
</template>
<script setup lang="ts">
import { CircleCheck, CircleAlert, Cloud, Clock } from 'lucide-vue-next'
import { MyCard, MyContainer, MyDivider, MyFlex, MyIcon, MyText } from '@mingyue-ui/vue'

const rows = [
  { title: '已同步 24 张照片', tone: 'success', icon: CircleCheck },
  { title: '2 个视频等待上传', tone: 'warning', icon: Clock },
  { title: '1 个文件无法读取', tone: 'danger', icon: CircleAlert },
] as const
</script>
