import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { afterEach, expect, it, vi } from 'vitest'
import MyPopover from '../components/MyPopover.vue'
import MySuggestionList from '../components/MySuggestionList.vue'
import MyModal from '../components/MyModal.vue'

enableAutoUnmount(afterEach)
afterEach(() => {
  vi.unstubAllGlobals()
  document.body.replaceChildren()
})

it('flips a virtual anchor on resize and isolates Escape from a parent modal', async () => {
  let resize!: () => void
  const disconnect = vi.fn()
  vi.stubGlobal('ResizeObserver', class {
    constructor(cb: () => void) { resize = cb }
    observe() {}
    disconnect = disconnect
  })
  const parent = mount(MyModal, { props: { open: true, title: 'Parent' } })
  const anchor = { getBoundingClientRect: () => ({ top: innerHeight - 80, bottom: innerHeight - 50, left: 20, right: 60 }) }
  const popup = mount(MyPopover, { props: { open: true, anchor } })
  await flushPromises()
  const panel = document.querySelector<HTMLElement>('.my-popover')!
  expect(panel.style.top).toBe(innerHeight - 42 + 'px')
  panel.getBoundingClientRect = () => new DOMRect(0, 0, 80, 100)
  resize()
  expect(panel.style.left).toBe('20px')
  await flushPromises()
  expect(panel.style.top).toBe(innerHeight - 188 + 'px')
  document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'Escape' }))
  expect(popup.emitted('update:open')).toEqual([[false]])
  expect(parent.emitted('update:open')).toBeUndefined()
  await popup.setProps({ open: false })
  expect(disconnect).toHaveBeenCalled()
})

it('keeps focus on the editor and only selects after composition', async () => {
  const anchor = document.createElement('input')
  document.body.append(anchor)
  anchor.focus()
  const wrapper = mount(MySuggestionList, {
    props: { id: 'list', label: 'People', anchor, open: true, items: [{ label: 'A' }, { label: 'B' }] },
  })
  const key = (key: string, isComposing = false) => wrapper.vm.handleKeydown(new KeyboardEvent('keydown', { key, isComposing }))
  expect(key('ArrowUp')).toBe(true)
  await flushPromises()
  expect(document.querySelector('[aria-selected=true]')?.id).toBe('list-1')
  expect(key('Enter', true)).toBe(false)
  expect(wrapper.emitted('select')).toBeUndefined()
  expect(key('Enter')).toBe(true)
  expect(wrapper.emitted('select')).toEqual([[{ label: 'B' }, 1]])
  expect(document.activeElement).toBe(anchor)
})
