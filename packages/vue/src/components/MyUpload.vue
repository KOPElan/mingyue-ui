<template>
  <div class="my-upload" :data-invalid="invalid || undefined" :data-disabled="disabled || undefined">
    <label class="my-upload-zone" :data-dragging="dragging || undefined"
      @dragover.prevent="dragging = !disabled" @dragleave="dragging = false" @drop.prevent="drop">
      <input ref="input" v-bind="$attrs" type="file" :accept="accept" :multiple="multiple" :name="name"
        :disabled="disabled" :required="required" :aria-invalid="invalid || undefined"
        @input="stopNative" @change.stop="pick" />
      <slot name="trigger">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" aria-hidden="true">
          <path d="M12 16V3m-5 5 5-5 5 5M4 14v4a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-4" />
        </svg>
        <strong>{{ label }}</strong>
        <small v-if="hint">{{ hint }}</small>
      </slot>
    </label>
    <p v-if="message" class="my-field-error my-flush" role="alert">{{ message }}</p>
    <div v-for="(file, index) in files" :key="index" class="my-upload-file">
      <div class="my-upload-info">
        <strong :title="file.name">{{ file.name }}</strong>
        <small aria-live="polite">{{ sizeText(file.size) }} · {{ statusText(file) }}</small>
        <MyProgress v-if="jobs.get(file)?.status === 'uploading'" :value="jobs.get(file)?.progress ?? 0" :aria-label="file.name" />
      </div>
      <MyButton v-if="jobs.get(file)?.status === 'uploading'" size="xs" @click="cancel(file)">{{ messages.cancel }}</MyButton>
      <MyButton v-else-if="(request || action) && jobs.get(file)?.status !== 'success'" size="xs" variant="soft"
        :disabled="disabled" @click="upload(file)">{{ jobs.get(file) ? messages.retry : messages.upload }}</MyButton>
      <MyButton variant="ghost" size="icon-sm" :disabled="disabled" :aria-label="messages.remove + ' ' + file.name" @click="remove(file)">×</MyButton>
    </div>
  </div>
</template>
<script setup lang="ts">
import { useLocaleText, useMingYueLocale } from '../composables/locale'
import { nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import MyProgress from './MyProgress.vue'
import MyButton from './MyButton.vue'

const { messages } = useMingYueLocale()

export interface MyUploadContext {
  signal: AbortSignal
  onProgress: (percent: number) => void
}
export type MyUploadRequest = (file: File, context: MyUploadContext) => Promise<unknown>
export type MyUploadRejection = 'type' | 'size' | 'limit' | 'duplicate'
let disposed = false
interface Job {
  done?: Promise<void>
  status: 'uploading' | 'success' | 'failed' | 'cancelled'
  controller: AbortController
  progress: number
}

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{
  accept?: string
  multiple?: boolean
  limit?: number
  maxSize?: number
  disabled?: boolean
  required?: boolean
  invalid?: boolean
  label?: string
  hint?: string
  name?: string
  action?: string
  request?: MyUploadRequest
  autoUpload?: boolean
}>(), { name: 'file' })
const label = useLocaleText(() => props.label, 'uploadPrompt')
const files = defineModel<File[]>({ default: () => [] })
const emit = defineEmits<{
  reject: [file: File, reason: MyUploadRejection]
  remove: [file: File]
  success: [file: File, response: unknown]
  error: [file: File, reason: unknown]
  cancel: [file: File]
}>()
const input = ref<HTMLInputElement>()
const dragging = ref(false)
const message = ref('')
const jobs = reactive(new Map<File, Job>())
const reasons = { type: messages.fileType, size: messages.fileSize, limit: messages.fileLimit, duplicate: messages.duplicate }
function sizeText(bytes: number) {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 ** 2) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / 1024 ** 2).toFixed(1) + ' MB'
}
function statusText(file: File) {
  const job = jobs.get(file)
  if (!job) return messages.selected
  if (job.status === 'uploading') return messages.uploading + ' ' + Math.round(job.progress) + '%'
  return { failed: messages.failed, success: messages.success, cancelled: messages.cancelled }[job.status]
}
function accepts(file: File) {
  const types = props.accept?.toLowerCase().split(',').map(t => t.trim()).filter(Boolean)
  return !types?.length || types.some(type => {
    if (type === '*/*') return true
    if (type.startsWith('.')) return file.name.toLowerCase().endsWith(type)
    if (type.endsWith('/*')) return file.type.startsWith(type.slice(0, -1))
    return file.type === type
  })
}
function stopNative(event: Event) {
  if (event.isTrusted) event.stopPropagation()
}
function pick(event: Event) {
  add(Array.from((event.target as HTMLInputElement).files ?? []))
}
function drop(event: DragEvent) {
  dragging.value = false
  add(Array.from(event.dataTransfer?.files ?? []))
}
function add(batch: File[]) {
  if (props.disabled) return
  message.value = ''
  const next = props.multiple ? [...files.value] : []
  const added: File[] = []
  for (const file of batch) {
    let reason: MyUploadRejection | undefined
    if (!accepts(file)) reason = 'type'
    else if (props.maxSize != null && file.size > props.maxSize) reason = 'size'
    else if (next.some(f => f.name === file.name && f.size === file.size && f.lastModified === file.lastModified)) reason = 'duplicate'
    else if ((!props.multiple && next.length) || (props.limit != null && next.length >= props.limit)) reason = 'limit'
    if (reason) {
      message.value = file.name + ' · ' + reasons[reason]
      emit('reject', file, reason)
    } else {
      next.push(file)
      added.push(file)
    }
  }
  if (added.length) files.value = next
  // A rejected selection must not replace the accepted native FileList.
  void nextTick(() => {
    if (disposed) return
    if (!added.length) syncInput()
    if (props.autoUpload) for (const file of added) void upload(file)
  })
}
function syncInput() {
  const el = input.value
  if (!el) return
  if (!files.value.length) el.value = ''
  else if (typeof DataTransfer !== 'undefined') {
    const transfer = new DataTransfer()
    for (const file of files.value) transfer.items.add(file)
    el.files = transfer.files
  }
  el.dispatchEvent(new Event('input', { bubbles: true }))
}
function remove(file: File) {
  if (props.disabled) return
  message.value = ''
  cancel(file)
  files.value = files.value.filter(f => f !== file)
  emit('remove', file)
}
function cancel(file: File) {
  const job = jobs.get(file)
  if (job?.status !== 'uploading') return
  job.status = 'cancelled'
  job.controller.abort()
  emit('cancel', file)
}
function post(file: File, context: MyUploadContext) {
  return new Promise<unknown>((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    const data = new FormData()
    data.append(props.name, file)
    xhr.open('POST', props.action!)
    xhr.upload.onprogress = event => {
      if (event.lengthComputable && event.total) context.onProgress(100 * event.loaded / event.total)
    }
    xhr.onload = () => xhr.status >= 200 && xhr.status < 300 ? resolve(xhr.response) : reject(new Error('HTTP ' + xhr.status))
    xhr.onerror = () => reject(new Error(messages.failed))
    xhr.onabort = () => reject(new DOMException(messages.aborted, 'AbortError'))
    const abort = () => xhr.abort()
    context.signal.addEventListener('abort', abort, { once: true })
    xhr.onloadend = () => context.signal.removeEventListener('abort', abort)
    xhr.send(data)
  })
}
async function upload(file: File) {
  if (disposed) return
  const previous = jobs.get(file)
  if (previous?.status === 'uploading') return previous.done
  if (previous?.status === 'success' || props.disabled || !files.value.includes(file) || (!props.request && !props.action)) return
  const controller = new AbortController()
  const job = reactive<Job>({ status: 'uploading', progress: 0, controller })
  jobs.set(file, job)
  job.done = runUpload(file, job)
  return job.done
}
async function runUpload(file: File, job: Job) {
  const { controller } = job
  const context: MyUploadContext = {
    signal: controller.signal,
    onProgress: percent => {
      if (job.status === 'uploading' && Number.isFinite(percent)) job.progress = Math.min(100, Math.max(0, percent))
    },
  }
  try {
    const response = await (props.request ?? post)(file, context)
    if (controller.signal.aborted) return
    job.status = 'success'
    emit('success', file, response)
  } catch (error) {
    if (controller.signal.aborted) return
    job.status = 'failed'
    emit('error', file, error)
  }
}
watch(() => [...files.value], () => {
  for (const file of jobs.keys()) {
    if (!files.value.includes(file)) { cancel(file); jobs.delete(file) }
  }
  syncInput()
}, { flush: 'post' })
onMounted(() => { if (files.value.length) syncInput() })
onBeforeUnmount(() => {
  disposed = true
  for (const job of jobs.values()) if (job.status === 'uploading') job.controller.abort()
})
defineExpose({ submit: () => Promise.all(files.value.map(upload)), cancel, focus: () => input.value?.focus() })
</script>
