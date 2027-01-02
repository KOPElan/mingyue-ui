import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, expect, it } from 'vitest'
import { nextTick } from 'vue'
import MyCommandPalette from '../components/MyCommandPalette.vue'
import { createMingYueLocale } from '../composables/locale'

enableAutoUnmount(afterEach)

const input = () => document.querySelector<HTMLInputElement>('[role="combobox"]')!
const options = () => Array.from(document.querySelectorAll('[role="option"]'))
const key = (key: string, isComposing = false) =>
  input().dispatchEvent(new KeyboardEvent('keydown', { key, isComposing, bubbles: true, cancelable: true }))

it('accepts external queries and leaves remote matching to the caller', async () => {
  const wrapper = mount(MyCommandPalette, {
    props: {
      open: true, items: [{ id: '1', title: 'Storage' }], filterable: false, query: 'disk',
      'onUpdate:query': (query: string) => { void wrapper.setProps({ query }) },
    },
  })
  expect(document.activeElement).toBe(input())
  expect(input().value).toBe('disk')
  input().dispatchEvent(new Event('compositionstart'))
  input().value = '文件'
  input().dispatchEvent(new Event('input'))
  key('Enter', true)
  key('Escape', true)
  expect(wrapper.emitted('select')).toBeUndefined()
  expect(wrapper.emitted('update:open')).toBeUndefined()
  expect(wrapper.emitted('update:query')).toBeUndefined()
  input().dispatchEvent(new Event('compositionend'))
  await nextTick()
  expect(wrapper.emitted('update:query')).toEqual([['文件']])
  expect(options()[0]?.textContent).toBe('Storage')
  await wrapper.setProps({ filterable: true })
  expect(options()).toHaveLength(0)
  await wrapper.setProps({ open: false })
  expect(wrapper.emitted('update:query')).toEqual([['文件'], ['']])
})

it('navigates by rendered group order and keeps the same ID active after async replacement', async () => {
  const items = [
    { id: 'a', title: 'Open', group: 'Actions' },
    { id: 'b', title: 'Server', group: 'Records' },
    { id: 'file 1', title: 'Save', group: 'Actions' },
  ]
  const wrapper = mount(MyCommandPalette, { props: { open: true, items, loading: true } })
  expect(options().map(option => option.textContent)).toEqual(['Open', 'Save', 'Server'])
  expect(document.querySelectorAll('[role="group"]')).toHaveLength(2)
  key('ArrowDown')
  await nextTick()
  expect(input().getAttribute('aria-activedescendant')).toBe(options()[1]?.id)
  const updated = { id: 'file 1', title: 'Save as', group: 'Actions' }
  await wrapper.setProps({ loading: false, items: [{ id: 'z', title: 'Extra' }, ...items.slice(0, 2), updated] })
  expect(document.querySelector('[aria-selected="true"]')?.textContent).toBe('Save as')
  key('Enter')
  expect(wrapper.emitted('select')).toEqual([[updated]])
  expect(wrapper.emitted('update:open')).toEqual([[false]])
})

it('defers the empty message while loading and resets stale active options', async () => {
  const wrapper = mount(MyCommandPalette, {
    props: { open: true, loading: true, items: [{ id: 'x', title: 'One' }] },
    global: { plugins: [createMingYueLocale({ locale: 'zh-CN' })] },
  })
  expect(document.querySelector('[role="status"]')?.textContent).toBe('加载中')
  expect(document.querySelector('[role="listbox"]')?.getAttribute('aria-busy')).toBe('true')
  expect(options()).toHaveLength(1)
  await wrapper.setProps({ items: [], loadingText: 'Searching' })
  expect(document.querySelector('[role="status"]')?.textContent).toBe('Searching')
  expect(document.querySelector('.my-empty')).toBeNull()
  expect(input().hasAttribute('aria-activedescendant')).toBe(false)
  key('Enter')
  expect(wrapper.emitted('select')).toBeUndefined()
  await wrapper.setProps({ loading: false })
  expect(document.querySelector('.my-empty')?.textContent).toBe('没有匹配项')
  await wrapper.setProps({ items: [{ id: 'y', title: 'Two' }] })
  expect(input().getAttribute('aria-activedescendant')).toBe(options()[0]?.id)
  key('Escape')
  expect(wrapper.emitted('update:open')).toEqual([[false]])
})
