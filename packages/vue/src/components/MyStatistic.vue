<template>
  <div class="my-stat-card my-statistic">
    <span class="my-stat-label">{{ label }}</span>
    <div class="my-stat-value">
      <slot :value="value" :formatted="formatted">{{ formatted }}</slot>
      <span v-if="unit" class="my-stat-unit">{{ unit }}</span>
    </div>
    <div v-if="trend != null || $slots.footer" class="my-stat-sub">
      <span v-if="trend != null" class="my-stat-trend" :data-direction="Math.sign(trend)">
        {{ trend > 0 ? '↑' : trend < 0 ? '↓' : '' }} {{ percent }}
      </span>
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useMingYueLocale } from '../composables/locale'

const props = defineProps<{
  label: string
  value: number | string
  unit?: string
  trend?: number
  locale?: string
  format?: Intl.NumberFormatOptions
}>()
const settings = useMingYueLocale()
const locale = computed(() => props.locale ?? settings.locale)
const formatted = computed(() => typeof props.value === 'string' ? props.value
  : new Intl.NumberFormat(locale.value, props.format).format(props.value))
const percent = computed(() => new Intl.NumberFormat(locale.value, {
  style: 'percent', maximumFractionDigits: 2,
}).format(Math.abs(props.trend ?? 0) / 100))
</script>
