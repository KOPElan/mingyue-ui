import { enableAutoUnmount, mount } from '@vue/test-utils'
import { h, nextTick } from 'vue'
import { afterEach, expect, it, vi } from 'vitest'
import MyDock from '../components/MyDock.vue'
import MyWindowModal from '../components/MyWindowModal.vue'
import MyNavList from '../components/MyNavList.vue'

enableAutoUnmount(afterEach)
afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
  document.body.replaceChildren()
})

it('MyWindowModal localizes controls without relying on button positions', async () => {
  const win = mount(MyWindowModal, { props: {
    open: true, title: '文档', zIndex: 30, bottomInset: '6rem', minHeight: '480px',
    labels: { maximize: '放大', restore: '还原', close: '关闭', fullscreen: '独立页面' },
  } })
  const panel = document.querySelector<HTMLElement>('[role="dialog"]')!
  expect(panel.getAttribute('aria-label')).toBe('文档')
  expect(panel.parentElement?.style.zIndex).toBe('30')
  expect(panel.parentElement?.style.paddingBottom).toBe('6rem')
  expect(panel.style.minHeight).toContain('480px')
  expect(panel.querySelector('[aria-label="放大"]')).toBeTruthy()
  await win.setProps({ maximized: true, showFullscreen: false })
  expect(panel.querySelector('[aria-label="还原"]')).toBeTruthy()
  expect(panel.querySelector('[aria-label="独立页面"]')).toBeNull()
  const esc = new KeyboardEvent('keydown', { key: 'Escape', cancelable: true })
  esc.preventDefault()
  document.dispatchEvent(esc)
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', isComposing: true }))
  expect(win.emitted('update:open')).toBeUndefined()
  panel.querySelector<HTMLButtonElement>('[aria-label="关闭"]')!.click()
  expect(win.emitted('update:open')).toEqual([[false]])
})

it('MyNavList keeps item actions and keyboard hints separate from navigation', async () => {
  const item = { id: '42', label: '主题', subtitle: '消息摘要', meta: '10:00' }
  const nav = mount(MyNavList, {
    props: { items: [item], modelValue: '42' },
    slots: { 'item-action': () => h('button', '编辑') },
  })
  const main = nav.get('.my-nav-item')
  expect(main.text()).toContain('消息摘要')
  expect(main.text()).toContain('10:00')
  await nav.get('.my-nav-actions button').trigger('click')
  expect(nav.emitted('select')).toBeUndefined()
  await nav.setProps({ compact: true })
  expect(main.attributes('aria-label')).toBe(item.label)
  await main.trigger('focus')
  await main.trigger('blur')
  expect(nav.emitted('item-enter')?.[0]?.[1]).toEqual(item)
  expect(nav.emitted('item-leave')?.[0]?.[1]).toEqual(item)
  await nav.setProps({ horizontal: true, compact: false })
  expect(nav.attributes('data-horizontal')).toBe('true')
  expect(main.attributes('aria-current')).toBe('page')
})

const items = Array.from({ length: 8 }, (_, i) => ({ id: String(i), title: 'App ' + i, draggable: i > 0 }))

it('MyDock supports controlled visibility, drag events and sibling actions', async () => {
  const dock = mount(MyDock, {
    props: { items, inline: true, visible: true, ariaLabel: '快捷栏' },
    slots: { 'item-action': () => h('button', { class: 'remove' }, '移除') },
  })
  const button = dock.get('button[draggable=true]')
  await button.trigger('focus')
  expect(document.querySelector('[role=tooltip]')).toBeTruthy()
  await button.trigger('dragstart')
  expect(document.querySelector('[role=tooltip]')).toBeNull()
  for (const event of ['dragover', 'drop', 'dragend']) await button.trigger(event)
  for (const event of ['dragstart', 'dragover', 'drop', 'dragend']) {
    expect(dock.emitted('item-' + event)?.[0]?.[1]).toEqual(items[1])
  }
  await dock.get('.my-dock-item + .remove').trigger('click')
  expect(dock.emitted('select')).toBeUndefined()
  await dock.setProps({ visible: false })
  expect(dock.get('[data-inline]').attributes('inert')).toBeDefined()
  await dock.setProps({ visible: true, tooltip: false })
  await button.trigger('mouseenter')
  expect(document.querySelector('[role=tooltip]')).toBeNull()
})

it('MyDock reserves space for More, supports custom overflow and closes on resize', async () => {
  vi.stubGlobal('innerWidth', 320)
  const dock = mount(MyDock, {
    attachTo: document.body,
    props: { items, fit: true, moreLabel: '更多' },
    slots: {
      'overflow-icon': () => h('i', { class: 'small-icon' }),
      'overflow-action': () => h('button', { role: 'menuitem' }, '移除'),
    },
  })
  await nextTick()
  expect(dock.findAll('.my-dock-entry')).toHaveLength(4)
  const more = dock.get('button[aria-label="更多"]')
  await more.trigger('click')
  await nextTick()
  expect(document.querySelectorAll('.small-icon')).toHaveLength(4)
  expect(dock.emitted('update:overflowOpen')?.[0]).toEqual([true])
  window.innerWidth = 1200
  window.dispatchEvent(new Event('resize'))
  await nextTick()
  expect(dock.findAll('.my-dock-entry')).toHaveLength(8)
  expect(document.querySelector('[role=menu]')).toBeNull()
  expect(dock.emitted('update:overflowOpen')?.at(-1)).toEqual([false])
})

it('MyDock preserves keyboard focus while auto-hidden and clears a stale tooltip', async () => {
  vi.useFakeTimers()
  const dock = mount(MyDock, { props: { items, autoHide: true }, attachTo: document.body })
  await dock.get('button[aria-label="Expand Dock"]').trigger('click')
  await nextTick()
  const first = dock.get('.my-dock-item').element as HTMLButtonElement
  expect(document.activeElement).toBe(first)
  await dock.get('.my-dock-wrapper').trigger('mouseleave')
  await vi.advanceTimersByTimeAsync(500)
  expect(dock.find('.my-dock-reveal-bar').exists()).toBe(false)
  first.blur()
  await vi.advanceTimersByTimeAsync(500)
  expect(dock.find('.my-dock-reveal-bar').exists()).toBe(true)
  expect(document.querySelector('[role=tooltip]')).toBeNull()
})
