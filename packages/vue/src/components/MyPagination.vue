<template>
  <nav class="my-pagination" :aria-label="ariaLabel">
    <span
      v-if="showTotal"
      style="margin-right: 0.5rem; font-size: 0.78rem; color: var(--my-fg-muted); font-variant-numeric: tabular-nums;"
    >
      <slot name="total" :total="total" :page="safePage" :total-pages="totalPages">{{ messages.total.replace('{n}', String(total)) }}</slot>
    </span>

    <button
      type="button"
      class="my-page-btn"
      :aria-label="prevLabel"
      :disabled="disabled || safePage <= 1"
      @click="go(safePage - 1)"
    >
      <slot name="prev">‹</slot>
    </button>

    <template v-for="(entry, idx) in entries" :key="entry === 'ellipsis' ? `e-${idx}` : entry">
      <span v-if="entry === 'ellipsis'" class="my-page-ellipsis" aria-hidden="true">…</span>
      <button
        v-else
        type="button"
        class="my-page-btn"
        :data-active="entry === safePage ? 'true' : undefined"
        :aria-current="entry === safePage ? 'page' : undefined"
        :disabled="disabled"
        @click="go(entry)"
      >
        {{ entry }}
      </button>
    </template>

    <button
      type="button"
      class="my-page-btn"
      :aria-label="nextLabel"
      :disabled="disabled || safePage >= totalPages"
      @click="go(safePage + 1)"
    >
      <slot name="next">›</slot>
    </button>
  </nav>
</template>

<script setup lang="ts">
import { useLocaleText, useMingYueLocale } from '../composables/locale'
import { computed } from 'vue'

const { messages } = useMingYueLocale()

const props = withDefaults(
  defineProps<{
    page: number
    total: number
    ariaLabel?: string
    prevLabel?: string
    nextLabel?: string
    pageSize?: number
    siblingCount?: number
    showTotal?: boolean
    disabled?: boolean
  }>(),
  {
    pageSize: 20,
    siblingCount: 1,
    showTotal: true,
    disabled: false,
  },
)
const ariaLabel = useLocaleText(() => props.ariaLabel, 'pagination', 'Pagination')
const prevLabel = useLocaleText(() => props.prevLabel, 'previous')
const nextLabel = useLocaleText(() => props.nextLabel, 'next')

const emit = defineEmits<{
  'update:page': [page: number]
  change: [page: number]
}>()

const totalPages = computed(() => Math.max(1, Math.ceil(Math.max(0, props.total) / Math.max(1, props.pageSize))))
const safePage = computed(() => Math.max(1, Math.min(totalPages.value, props.page || 1)))

const entries = computed<Array<number | 'ellipsis'>>(() => {
  const count = totalPages.value
  const current = safePage.value
  const siblings = Math.max(0, props.siblingCount)

  if (count <= 5 + siblings * 2) {
    return Array.from({ length: count }, (_, i) => i + 1)
  }

  const left = Math.max(2, current - siblings)
  const right = Math.min(count - 1, current + siblings)
  const result: Array<number | 'ellipsis'> = [1]

  if (left > 2) result.push('ellipsis')
  for (let i = left; i <= right; i++) result.push(i)
  if (right < count - 1) result.push('ellipsis')

  result.push(count)
  return result
})

function go(next: number) {
  if (props.disabled) return
  const clamped = Math.max(1, Math.min(totalPages.value, next))
  if (clamped === safePage.value) return
  emit('update:page', clamped)
  emit('change', clamped)
}
</script>
