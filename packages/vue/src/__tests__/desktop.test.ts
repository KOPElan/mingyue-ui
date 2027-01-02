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

it('MyDock moves counts with the icon and keeps activity dots on the stationary buttons', async () => {
  const mail = { id: 'mail', title: 'Mail', active: true, badge: 6 }
  const rest = [{ ...items[0]!, badge: 0 }, { ...items[1]!, active: true }, ...items.slice(2)]
  const dock = mount(MyDock, {
    props: { items: [mail, ...rest], maxVisible: 2 },
    slots: { 'item-icon': () => h('i', { class: 'custom-icon' }) },
  })
  const button = dock.get('[aria-label="Mail"]')
  expect(button.get('.my-dock-tile > .custom-icon + .my-dock-badge').text()).toBe('6')
  expect(button.find('.my-dock-tile + .my-dock-dot').exists()).toBe(true)
  expect(dock.find('[aria-label="App 0"] .my-dock-badge').exists()).toBe(false)
  const more = dock.get('[aria-haspopup="menu"]')
  expect(more.get('.my-dock-tile > .my-dock-badge').text()).toBe('7')
  expect(more.find('.my-dock-tile + .my-dock-dot').exists()).toBe(true)

  await dock.setProps({ items: [{ ...mail, badge: '99+' }, ...rest] })
  expect(button.get('.my-dock-tile > .my-dock-badge').text()).toBe('99+')
  await button.trigger('click')
  expect(dock.emitted('select')?.[0]).toEqual([{ ...mail, badge: '99+' }])
  await dock.setProps({ items: [{ ...mail, badge: '' }] })
  expect(dock.find('.my-dock-badge').exists()).toBe(false)
  expect(button.find('.my-dock-dot').exists()).toBe(true)
})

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

it('shares one rich hint for compact items and cancels hover when leaving or expanding', async () => {
  vi.useFakeTimers()
  const items = [{ id: 'a', label: '首页' }, { id: 'b', label: '任务', subtitle: '待审批', badge: 3 }]
  const nav = mount(MyNavList, { attachTo: document.body, props: { items, compact: true } })
  const [first, second] = nav.findAll('.my-nav-item')
  const hint = () => document.querySelector('[role=tooltip]')
  await first!.trigger('mouseenter')
  await vi.advanceTimersByTimeAsync(30)
  expect(hint()).toBeNull()
  await first!.trigger('mouseleave')
  await vi.advanceTimersByTimeAsync(60)
  expect(hint()).toBeNull()
  await second!.trigger('mouseenter')
  await vi.advanceTimersByTimeAsync(60)
  expect(hint()?.textContent).toContain('任务')
  expect(hint()?.textContent).toContain('待审批')
  expect(hint()?.textContent).toContain('3')
  expect(nav.find('[role=tooltip]').exists()).toBe(false)
  await nav.setProps({ compact: false })
  expect(hint()).toBeNull()
  await first!.trigger('mouseenter')
  await vi.advanceTimersByTimeAsync(100)
  expect(hint()).toBeNull()
})

it('shows compact labels on focus and honors Escape, selection and custom hint opt-out', async () => {
  const item = { id: 'a', label: '设置' }
  const nav = mount(MyNavList, { attachTo: document.body, props: { items: [item], compact: true } })
  const button = nav.get<HTMLButtonElement>('.my-nav-item')
  const hint = () => document.querySelector('[role=tooltip]')
  button.element.focus()
  await nextTick()
  expect(hint()?.textContent).toBe('设置')
  await nav.trigger('scroll')
  expect(hint()?.textContent).toBe('设置')
  await button.trigger('keydown', { key: 'Escape' })
  expect(hint()).toBeNull()
  await button.trigger('blur')
  await button.trigger('focus')
  await button.trigger('click')
  expect(nav.emitted('select')).toEqual([[item]])
  expect(hint()).toBeNull()
  await nav.setProps({ tooltip: false })
  await button.trigger('focus')
  expect(nav.emitted('item-enter')).toHaveLength(3)
  expect(button.attributes('aria-label')).toBe('设置')
  expect(hint()).toBeNull()
})

it('flips hints beside a right rail, clamps to the viewport and removes stale anchors', async () => {
  const nav = mount(MyNavList, {
    attachTo: document.body, props: { items: [{ id: 'a', label: '侧栏' }], compact: true, tooltipDelay: 0 },
  })
  const button = nav.get<HTMLButtonElement>('.my-nav-item')
  const rect = vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
    return this === button.element ? new DOMRect(window.innerWidth - 44, 0, 40, 40) : new DOMRect(0, 0, 120, 70)
  })
  try {
    await button.trigger('mouseenter')
    await nextTick()
    const hint = document.querySelector<HTMLElement>('[role=tooltip]')!
    expect(hint.style.left).toBe(window.innerWidth - 44 - 10 - 120 + 'px')
    expect(hint.style.top).toBe('8px')
    await nav.setProps({ items: [] })
    expect(document.querySelector('[role=tooltip]')).toBeNull()
  } finally {
    rect.mockRestore()
  }
})
