import { enableAutoUnmount, mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import MyConfirmDialog from '../components/MyConfirmDialog.vue'
import MyModal from '../components/MyModal.vue'
import { useConfirm } from '../composables/useConfirm'

enableAutoUnmount(afterEach)

const api = useConfirm()
const get = (selector: string) => document.querySelector<HTMLElement>(selector)!
const key = (name: string, options: KeyboardEventInit = {}) =>
  document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true, ...options }))

describe('prompt and modal keyboard interactions', () => {
  it('selects the initial name, submits edited text and restores focus', async () => {
    const opener = document.createElement('button')
    document.body.append(opener)
    opener.focus()
    mount(MyConfirmDialog, { props: { closeLabel: '关闭', zIndex: 180 } })
    const result = api.prompt({ title: '重命名', initial: 'before' })
    await nextTick()
    const field = get('input') as HTMLInputElement
    expect(document.activeElement).toBe(field)
    expect([field.selectionStart, field.selectionEnd]).toEqual([0, 6])
    expect(get('[role=dialog]').getAttribute('aria-label')).toBe('重命名')
    expect(get('.my-modal-backdrop').style.zIndex).toBe('180')
    expect(get('button[aria-label="关闭"]')).toBeTruthy()
    field.value = '新文件'
    field.dispatchEvent(new Event('input'))
    field.form!.dispatchEvent(new Event('submit', { cancelable: true }))
    expect(await result).toBe('新文件')
    await nextTick()
    expect(document.activeElement).toBe(opener)
    opener.remove()
  })

  it('distinguishes empty submission, cancellation, supersession and unmount', async () => {
    const host = mount(MyConfirmDialog)
    const empty = api.prompt({ title: 'Name' })
    await nextTick()
    get('button[data-variant="primary"]').click()
    expect(await empty).toBe('')
    const first = api.prompt({ title: 'Name', initial: 'one' })
    await nextTick()
    const second = api.prompt({ title: 'Name', initial: 'two' })
    await nextTick()
    expect(await first).toBeNull()
    expect((document.activeElement as HTMLInputElement).value).toBe('two')
    get('.my-modal-backdrop').click()
    expect(await second).toBeNull()
    const third = api.prompt({ title: 'Name' })
    host.unmount()
    expect(await third).toBeNull()
  })

  it('traps Tab, respects IME and closes only the innermost modal', async () => {
    const outer = mount(MyModal, { props: { open: true, title: 'Outer' } })
    const previous = document.activeElement
    mount(MyConfirmDialog)
    const answer = api.danger('Delete?')
    await nextTick()
    expect(document.activeElement?.textContent).toBe('取消')
    const buttons = get('[aria-label="Delete?"]').querySelectorAll('button')
    buttons[0].focus()
    key('Tab', { shiftKey: true })
    expect(document.activeElement).toBe(buttons[2])
    key('Tab')
    expect(document.activeElement).toBe(buttons[0])
    key('Escape', { isComposing: true })
    expect(api.state.open).toBe(true)
    const listener = vi.fn()
    window.addEventListener('keydown', listener)
    key('k', { ctrlKey: true })
    key('Escape')
    window.removeEventListener('keydown', listener)
    expect(listener).not.toHaveBeenCalled()
    expect(await answer).toBe(false)
    await nextTick()
    expect(document.activeElement).toBe(previous)
    expect(outer.emitted('update:open')).toBeUndefined()
  })

  it('keeps a loading dialog open on header, backdrop and Escape', () => {
    const host = mount(MyConfirmDialog, { props: { open: true, title: 'Wait', loading: true } })
    get('button[aria-label="Close"]').click()
    get('.my-modal-backdrop').click()
    key('Escape')
    expect(host.emitted('cancel')).toBeUndefined()
  })
})
