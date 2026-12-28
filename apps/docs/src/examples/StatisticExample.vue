<template>
  <MyContainer flush max-width="38rem">
    <MyGrid min-column-width="12rem">
      <MyStatistic label="本月新增照片" :value="2846" unit="张" :trend="12.6">
        <template #footer>较上月</template>
      </MyStatistic>
      <MyStatistic label="可用空间" :value="1.842" :format="{ maximumFractionDigits: 2 }" unit="TB" :trend="-3.2">
        <template #footer>较上月</template>
      </MyStatistic>
    </MyGrid>
  </MyContainer>
</template>

<script setup lang="ts">
import { MyContainer, MyGrid, MyStatistic } from '@mingyue-ui/vue'
</script>
