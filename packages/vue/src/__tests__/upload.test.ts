import { afterEach, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import MyUpload, { type MyUploadContext } from '../components/MyUpload.vue'

enableAutoUnmount(afterEach)
afterEach(() => vi.unstubAllGlobals())
const photo = new File(['a'], 'one.PNG', { type: 'image/png' })
const note = new File(['b'], 'note.txt', { type: 'text/plain' })
const drop = (files: File[]) => ({ dataTransfer: { files } })

it('filters dropped files by MIME, extension, byte size, duplicates and count before upload', async () => {
  const field = mount(MyUpload, { props: { multiple: true, limit: 2, accept: 'image/*, .TXT', maxSize: 2 } })
  await field.get('label').trigger('drop', drop([photo, photo, new File(['a'], 'bad.pdf'),
    new File(['abc'], 'big.txt'), note, new File(['c'], 'third.txt')]))
  expect(field.emitted('reject')?.map(args => args[1])).toEqual(['duplicate', 'type', 'size', 'limit'])
  expect(field.emitted('update:modelValue')).toEqual([[[photo, note]]])
  expect(field.findAll('.my-upload-file')).toHaveLength(2)
  await field.get('button').trigger('click')
  expect(field.emitted('remove')).toEqual([[photo]])
  expect(field.emitted('update:modelValue')?.at(-1)).toEqual([[note]])
  await field.setProps({ disabled: true })
  await field.get('label').trigger('drop', drop([photo]))
  expect(field.emitted('update:modelValue')).toHaveLength(2)
})

it('keeps a previous single selection on rejection and accepts a replacement', async () => {
  const field = mount(MyUpload, { props: { accept: '.png' } })
  const zone = field.get('label')
  await zone.trigger('drop', drop([photo]))
  await zone.trigger('drop', drop([note]))
  expect(field.emitted('update:modelValue')).toHaveLength(1)
  const next = new File(['replacement'], 'two.png')
  await zone.trigger('drop', drop([next]))
  expect(field.emitted('update:modelValue')?.at(-1)).toEqual([[next]])
})

it('reports progress, aborts and ignores a late response even after retry', async () => {
  const attempts: { context: MyUploadContext; resolve: (result: string) => void }[] = []
  const request = vi.fn((_file: File, context: MyUploadContext) => new Promise<string>(resolve => {
    attempts.push({ context, resolve })
  }))
  const field = mount(MyUpload, { props: { autoUpload: true, request } })
  await field.get('label').trigger('drop', drop([photo]))
  await nextTick()
  attempts[0].context.onProgress(42)
  await nextTick()
  expect(field.get('[role=progressbar]').attributes('aria-valuenow')).toBe('42')
  await field.get('button').trigger('click')
  expect(attempts[0].context.signal.aborted).toBe(true)
  expect(field.emitted('cancel')).toEqual([[photo]])
  await field.get('button').trigger('click')
  attempts[0].resolve('late')
  attempts[1].resolve('saved')
  await flushPromises()
  expect(field.emitted('success')).toEqual([[photo, 'saved']])
  expect(field.emitted('error')).toBeUndefined()
  await field.vm.submit()
  expect(request).toHaveBeenCalledTimes(2)
})

it('handles request failure and aborts pending work on external reset and unmount', async () => {
  const signals: AbortSignal[] = []
  const request = vi.fn((_file: File, context: MyUploadContext) => {
    signals.push(context.signal)
    return signals.length === 1 ? Promise.reject('offline') : new Promise<void>(() => {})
  })
  const field = mount(MyUpload, { props: { modelValue: [photo], request } })
  await field.vm.submit()
  expect(field.emitted('error')).toEqual([[photo, 'offline']])
  void field.vm.submit()
  await field.setProps({ modelValue: [] })
  expect(signals[1].aborted).toBe(true)
  await field.setProps({ modelValue: [note] })
  void field.vm.submit()
  field.unmount()
  expect(signals[2].aborted).toBe(true)
})

it('sends a named multipart POST only on request and rejects HTTP errors', async () => {
  const open = vi.fn()
  const send = vi.fn()
  let status = 413
  vi.stubGlobal('XMLHttpRequest', class {
    open = open
    upload = {}
    status = status
    response = 'ok'
    onload!: () => void
    send(data: FormData) { send(data); this.onload() }
  })
  const field = mount(MyUpload, { props: { name: 'asset', action: '/upload', modelValue: [photo] } })
  expect(send).not.toHaveBeenCalled()
  await field.vm.submit()
  expect(open).toHaveBeenCalledWith('POST', '/upload')
  expect(send.mock.calls[0][0].get('asset')).toBe(photo)
  expect(field.emitted('error')?.[0][1]).toEqual(new Error('HTTP 413'))
  status = 201
  await field.vm.submit()
  expect(field.emitted('success')).toEqual([[photo, 'ok']])
})

it('does not start a queued upload after unmount', async () => {
  const request = vi.fn(async () => 'done')
  const field = mount(MyUpload, { props: { autoUpload: true, request } })
  const input = field.get('input').element
  Object.defineProperty(input, 'files', { value: [photo] })
  input.dispatchEvent(new Event('change'))
  field.unmount()
  await flushPromises()
  expect(request).not.toHaveBeenCalled()
})

it.each([true, false])('submit waits for the active request (autoUpload=%s)', async autoUpload => {
  let finish!: () => void
  const request = vi.fn(() => new Promise<void>(resolve => { finish = resolve }))
  const field = mount(MyUpload, { props: { autoUpload, request } })
  await field.get('label').trigger('drop', drop([photo]))
  await nextTick()
  if (!autoUpload) await field.get('button').trigger('click')
  expect(request).toHaveBeenCalledTimes(1)
  const after = vi.fn()
  const pending = field.vm.submit().then(after)
  await flushPromises()
  expect(after).not.toHaveBeenCalled()
  finish()
  await pending
  expect(after).toHaveBeenCalledTimes(1)
  expect(request).toHaveBeenCalledTimes(1)
})
