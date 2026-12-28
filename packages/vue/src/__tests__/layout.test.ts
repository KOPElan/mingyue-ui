import { afterEach, expect, it, vi } from 'vitest'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { MyContainer, MyFlex, MyGrid, MyResponsiveNav, MyScrollArea } from '../index'

enableAutoUnmount(afterEach)
afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

it('uses native semantic containers and focusable, named scroll regions', () => {
  const wrap = mount(MyContainer, { props: { as: 'section', flush: true, maxWidth: '720px' } })
  expect(wrap.get('section.my-responsive[data-flush]').attributes('style')).toContain('720px')
  const row = mount(MyFlex, { props: { wrap: false, gap: 'lg', align: 'center' } })
  expect(row.attributes('data-gap')).toBe('lg')
  expect(row.attributes('style')).toContain('nowrap')
  const area = mount(MyScrollArea, { props: { axis: 'both', label: 'Logs', maxHeight: '8rem' } })
  expect(area.get('[role=region][tabindex="0"]').attributes('aria-label')).toBe('Logs')
  expect(area.vm.viewport).toBe(area.element)
})

it('clears obsolete grid sizes on mode changes and never emits fractional tracks', async () => {
  const grid = mount(MyGrid, { props: { columns: { base: 0, sm: 2, xl: 3.5 } } })
  const style = (grid.element as HTMLElement).style
  expect(style.getPropertyValue('--my-cols-base')).toBe('1')
  expect(style.getPropertyValue('--my-cols-sm')).toBe('2')
  expect(style.getPropertyValue('--my-cols-xl')).toBe('')
  await grid.setProps({ columns: 3 })
  expect(style.getPropertyValue('--my-cols-sm')).toBe('')
  expect(style.getPropertyValue('--my-cols-base')).toBe('3')
  await grid.setProps({ columns: undefined, minColumnWidth: '11rem' })
  expect(style.getPropertyValue('--my-cols-base')).toBe('')
  expect(style.getPropertyValue('--my-grid-min')).toBe('11rem')
  expect(grid.attributes('data-fixed')).toBeUndefined()
})

const items = [{ id: 'a', label: 'Home' }, { id: 'b', label: 'Settings' }]
it('opens a real drawer, selecting once closes and restores focus to its trigger', async () => {
  const nav = mount(MyResponsiveNav, { attachTo: document.body, props: { mode: 'drawer', items, title: 'Menu' } })
  const trigger = nav.get('button')
  trigger.element.focus()
  await trigger.trigger('click')
  const panel = document.querySelector('[role=dialog]')!
  expect(panel.getAttribute('aria-label')).toBe('Menu')
  panel.querySelectorAll<HTMLButtonElement>('.my-nav-item')[1]!.click()
  await nextTick()
  expect(nav.emitted('update:modelValue')).toEqual([['b']])
  expect(nav.emitted('select')).toEqual([[items[1]]])
  expect(nav.emitted('update:open')).toEqual([[true], [false]])
  expect(document.querySelector('[role=dialog]')).toBeNull()
  expect(document.activeElement).toBe(trigger.element)
})

it('switches an externally controlled drawer to inline navigation when its breakpoint changes', async () => {
  const match = vi.fn((query: string) => Object.assign(new EventTarget(), { matches: query.includes('64rem') }))
  vi.stubGlobal('matchMedia', match)
  const nav = mount(MyResponsiveNav, { props: { items, externalTrigger: true, open: true, modelValue: 'b' } })
  await nextTick()
  expect(nav.find('button').exists()).toBe(false)
  expect(document.documentElement.style.overflow).toBe('hidden')
  expect(document.querySelector('[role=dialog] [aria-current]')?.textContent).toContain('Settings')
  await nav.setProps({ drawerBelow: 'sm' })
  expect(nav.emitted('update:open')).toEqual([[false]])
  expect(nav.get('[aria-current]').text()).toContain('Settings')
  expect(document.documentElement.style.overflow).not.toBe('hidden')
  expect(document.querySelector('[role=dialog]')).toBeNull()
})
