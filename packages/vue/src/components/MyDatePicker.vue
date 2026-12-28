<template>
  <div ref="anchor" class="my-picker my-date-picker" :style="{ width }" :data-disabled="disabled || undefined" :data-invalid="invalid || undefined">
    <input ref="input" v-bind="$attrs" class="my-input" :type="type" :value="modelValue"
      :disabled="disabled" :readonly="readonly" :min="min" :max="max" :aria-invalid="invalid || undefined"
      @input="modelValue = ($event.target as HTMLInputElement).value" @keydown.alt.down.prevent="show" />
    <button v-if="clearable && modelValue" type="button" class="my-btn my-date-clear" data-variant="ghost" data-size="icon-sm"
      :disabled="locked" :aria-label="clearLabel" @click="commit('')">×</button>
    <button ref="trigger" class="my-btn" type="button" data-variant="ghost" data-size="icon-sm"
      :disabled="locked" :aria-label="pickerLabel" :aria-expanded="open" aria-haspopup="dialog"
      @click="open ? open = false : show()">
      <svg width="17" height="17" viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.5"
        stroke-linecap="round" fill="none" aria-hidden="true">
        <template v-if="type === 'time'"><circle cx="10" cy="10" r="8"/><path d="M10 5v5l3 2"/></template>
        <template v-else><rect x="2" y="4" width="16" height="14" rx="3"/><path d="M6 2v4m8-4v4M2 9h16"/></template>
      </svg>
    </button>
    <MyPopover v-model:open="open" :anchor="anchor" :offset="5">
      <div ref="panel" class="my-calendar" role="dialog" :aria-label="pickerLabel"
        @keydown.tab="leave" @focusout="onFocusOut">
        <template v-if="type !== 'time'">
          <div class="my-row my-between">
            <MyButton size="icon-sm" variant="ghost" :aria-label="messages.prevMonth" :disabled="!canMove(-1)" @click="moveMonth(-1)">‹</MyButton>
            <strong aria-live="polite">{{ monthTitle }}</strong>
            <MyButton size="icon-sm" variant="ghost" :aria-label="messages.nextMonth" :disabled="!canMove(1)" @click="moveMonth(1)">›</MyButton>
          </div>
          <div class="my-calendar-grid" @keydown="navigate">
            <span v-for="day in weekdays" :key="day" aria-hidden="true">{{ day }}</span>
            <button v-for="day in days" :key="day" type="button" :aria-label="day"
              :disabled="!allowed(day)" :aria-current="day === today ? 'date' : undefined"
              :aria-pressed="day === draft" :data-muted="day.slice(0, 7) !== cursor.slice(0, 7) || undefined"
              :tabindex="day === cursor ? 0 : -1" @click="pick(day)">
              {{ Number(day.slice(-2)) }}
            </button>
          </div>
        </template>
        <label v-if="type !== 'date'" class="my-calendar-time">
          {{ messages.time }}
          <input ref="clock" type="time" class="my-input" v-model="time" required :min="minTime" :max="maxTime" />
        </label>
        <div class="my-row my-between">
          <MyButton size="sm" variant="ghost" :disabled="!allowed(today) && type !== 'time'" @click="now">
            {{ type === 'date' ? messages.today : messages.now }}
          </MyButton>
          <MyButton v-if="clearable && modelValue" size="sm" variant="ghost" @click="commit('')">{{ clearLabel }}</MyButton>
          <MyButton v-if="type === 'date'" size="sm" @click="open = false">{{ messages.cancel }}</MyButton>
          <MyButton v-else size="sm" variant="primary" :disabled="!valid" @click="commit(value)">{{ messages.ok }}</MyButton>
        </div>
      </div>
    </MyPopover>
  </div>
</template>

<script setup lang="ts">
import { useLocaleText, useMingYueLocale } from '../composables/locale'
import { computed, ref, watch, nextTick } from 'vue'
import MyButton from './MyButton.vue'
import MyPopover from './MyPopover.vue'

const settings = useMingYueLocale()
const { messages } = settings

defineOptions({ inheritAttrs: false })
export type MyDatePickerType = 'date' | 'time' | 'datetime-local'
const props = withDefaults(defineProps<{
  width?: string
  type?: MyDatePickerType
  min?: string
  max?: string
  clearable?: boolean
  disabled?: boolean
  readonly?: boolean
  invalid?: boolean
  firstDayOfWeek?: 0 | 1
  pickerLabel?: string
  clearLabel?: string
}>(), { type: 'date' })
const pickerLabel = useLocaleText(() => props.pickerLabel, 'picker')
const clearLabel = useLocaleText(() => props.clearLabel, 'clear')
const modelValue = defineModel<string>({ required: true })
const open = ref(false)
const locked = computed(() => props.disabled || props.readonly)
const anchor = ref<HTMLElement>()
const input = ref<HTMLInputElement>()
const panel = ref<HTMLElement>()
const clock = ref<HTMLInputElement>()
const trigger = ref<HTMLButtonElement>()
const today = ref('')
const draft = ref('')
const cursor = ref('')
const time = ref('')
const year = computed(() => Number(cursor.value.slice(0, 4)))
const month = computed(() => Number(cursor.value.slice(5, 7)) - 1)
const value = computed(() => props.type === 'date' ? draft.value :
  props.type === 'time' ? time.value : draft.value + 'T' + time.value)
const minTime = computed(() => boundary(props.min))
const maxTime = computed(() => boundary(props.max))
function boundary(limit?: string) {
  if (props.type === 'time') return limit
  return limit?.startsWith(draft.value + 'T') ? limit.slice(11) : undefined
}
// HTML time values may omit zero seconds and trailing fractional digits.
function milliseconds(raw?: string) {
  const parts = raw?.match(/^([01]\d|2[0-3]):([0-5]\d)(?::([0-5]\d)(?:\.(\d{1,3}))?)?$/)
  if (!parts) return undefined
  return ((Number(parts[1]) * 60 + Number(parts[2])) * 60 + Number(parts[3] ?? 0)) * 1000
    + Number((parts[4] ?? '').padEnd(3, '0'))
}
const clockRange = computed(() => {
  const current = milliseconds(time.value)
  const lo = milliseconds(minTime.value)
  const hi = milliseconds(maxTime.value)
  if (current == null) return { valid: false, fallback: minTime.value }
  const early = lo != null && current < lo
  const late = hi != null && current > hi
  const overnight = lo != null && hi != null && lo > hi
  return { valid: overnight ? !(early && late) : !(early || late), fallback: early ? minTime.value : maxTime.value }
})
const valid = computed(() =>
  (props.type === 'time' || allowed(draft.value)) && (props.type === 'date' || clockRange.value.valid))

// Calendar arithmetic uses civil dates. Only the clock shortcut reads the local timezone.
function pad(n: number) { return String(n).padStart(2, '0') }
function localDate(d: Date) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) }
function civil(y: number, m: number, d: number) {
  const date = new Date(0)
  date.setUTCFullYear(y, m, d)
  return date
}
function iso(date: Date) { return date.toISOString().split('T')[0]! }
function allowed(day: string) {
  return day.length === 10 && day >= '0001-01-01' && (!props.min || day >= props.min.slice(0, 10)) &&
    (!props.max || day <= props.max.slice(0, 10))
}
function clamp(day: string) {
  if (props.min && day < props.min.slice(0, 10)) return props.min.slice(0, 10)
  if (props.max && day > props.max.slice(0, 10)) return props.max.slice(0, 10)
  return day
}
const firstDay = computed(() => props.firstDayOfWeek ?? settings.firstDayOfWeek)
const weekday = computed(() => new Intl.DateTimeFormat(settings.locale, {
  weekday: settings.locale === 'en' ? 'short' : 'narrow', timeZone: 'UTC',
}))
const weekdays = computed(() => Array.from({ length: 7 }, (_, i) =>
  weekday.value.format(civil(2024, 0, 7 + firstDay.value + i))))
const monthTitle = computed(() => settings.locale === 'en'
  ? new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric', timeZone: 'UTC' })
      .format(civil(year.value, month.value, 1))
  : year.value + ' 年 ' + (month.value + 1) + ' 月')
const days = computed(() => {
  const offset = (civil(year.value, month.value, 1).getUTCDay() + 7 - firstDay.value) % 7
  return Array.from({ length: 42 }, (_, i) => iso(civil(year.value, month.value, 1 - offset + i)))
})
function canMove(step: number) {
  const edge = civil(year.value, month.value + (step < 0 ? 0 : 1), step < 0 ? 0 : 1)
  return allowed(iso(edge))
}
function moveMonth(step: number) {
  if (!canMove(step)) return
  const last = civil(year.value, month.value + step + 1, 0).getUTCDate()
  cursor.value = clamp(iso(civil(year.value, month.value + step, Math.min(last, Number(cursor.value.slice(-2))))))
}
function focusDay() {
  panel.value?.querySelector<HTMLElement>('.my-calendar-grid [tabindex="0"]')?.focus({ preventScroll: true })
}
function navigate(event: KeyboardEvent) {
  const deltas: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }
  if (event.key === 'PageUp' || event.key === 'PageDown') moveMonth(event.key === 'PageUp' ? -1 : 1)
  else if (Object.hasOwn(deltas, event.key)) {
    const next = iso(civil(year.value, month.value, Number(cursor.value.slice(-2)) + deltas[event.key]))
    if (allowed(next)) cursor.value = next
  } else return
  event.preventDefault()
  void nextTick(focusDay)
}
function fitTime() {
  const { valid, fallback } = clockRange.value
  if (!valid && fallback) time.value = fallback
}
function show() {
  if (locked.value || open.value) return
  today.value = localDate(new Date())
  const date = modelValue.value?.slice(0, 10)
  draft.value = cursor.value = props.type === 'time' ? today.value : clamp(date || today.value)
  time.value = (props.type === 'time' ? modelValue.value : modelValue.value?.slice(11)) || '00:00'
  if (props.type === 'datetime-local') fitTime()
  open.value = true
  void nextTick(() => props.type === 'time' ? clock.value?.focus() : focusDay())
}
function pick(day: string) {
  if (!allowed(day)) return
  draft.value = cursor.value = day
  if (props.type === 'date') commit(day)
  else {
    fitTime()
    void nextTick(focusDay)
  }
}
function now() {
  const date = new Date()
  draft.value = cursor.value = localDate(date)
  time.value = pad(date.getHours()) + ':' + pad(date.getMinutes())
  if (props.type === 'datetime-local') fitTime()
  if (props.type === 'date') commit(draft.value)
}
function commit(next: string) {
  const field = input.value
  if (!field || locked.value) return
  open.value = false
  field.value = next
  field.dispatchEvent(new Event('input', { bubbles: true }))
  field.dispatchEvent(new Event('change', { bubbles: true }))
  field.focus()
}
function onFocusOut(event: FocusEvent) {
  if (event.relatedTarget instanceof Node && !panel.value?.contains(event.relatedTarget) &&
      !anchor.value?.contains(event.relatedTarget)) open.value = false
}
function leave(event: KeyboardEvent) {
  const items = panel.value?.querySelectorAll('button:enabled:not([tabindex="-1"]), input')
  if (!items || event.target !== items[event.shiftKey ? 0 : items.length - 1]) return
  event.preventDefault()
  open.value = false
  trigger.value?.focus()
}
watch(open, shown => {
  if (!shown && panel.value?.contains(document.activeElement)) trigger.value?.focus()
})
watch([locked, () => props.type, () => props.min, () => props.max], () => { open.value = false })
defineExpose({ focus: () => input.value?.focus(), blur: () => input.value?.blur() })
</script>
