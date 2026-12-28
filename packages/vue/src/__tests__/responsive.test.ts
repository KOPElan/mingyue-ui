import { afterEach, expect, it, vi } from 'vitest'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import MySidebar from '../components/MySidebar.vue'
import MyDrawer from '../components/MyDrawer.vue'
import { useBreakpoint } from '../composables/useBreakpoint'

enableAutoUnmount(afterEach)
afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
  document.documentElement.style.overflow = ''
})

it('uses the selected dimension and clamps surface opacity', async () => {
  const wrapper = mount(MyDrawer, { props: { open: true, side: 'bottom', height: '180px', surfaceOpacity: 2, showClose: false, ariaLabel: 'Panel' } })
  const panel = document.querySelector<HTMLElement>('.my-drawer')!
  expect(panel.getAttribute('aria-label')).toBe('Panel')
  expect(panel.querySelector('button')).toBeNull()
  expect(panel.style.height).toBe('180px')
  expect(panel.style.getPropertyValue('--my-drawer-opacity')).toBe('1')
  await wrapper.setProps({ side: 'right', width: '20rem', surfaceOpacity: -1 })
  expect(panel.style.width).toBe('20rem')
  expect(panel.style.getPropertyValue('--my-drawer-opacity')).toBe('0')
})

it('keeps page interaction available for contained previews', () => {
  const wrapper = mount(MyDrawer, { props: { open: true, contained: true, closeLabel: '关闭' } })
  expect(wrapper.get('[role=region] button').attributes('aria-label')).toBe('关闭')
  expect(document.documentElement.style.overflow).toBe('')
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
  expect(wrapper.emitted('update:open')).toBeUndefined()
})

it('routes escape only to the top layer and restores scroll and focus', async () => {
  const trigger = document.body.appendChild(document.createElement('button'))
  trigger.focus()
  const style = document.documentElement.style
  style.overflow = 'auto'
  const first = mount(MyDrawer, { props: { open: true, title: 'A' } })
  const next = mount(MyDrawer, { props: { open: true, title: 'B' } })
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
  expect(next.emitted('update:open')).toEqual([[false]])
  expect(first.emitted('update:open')).toBeUndefined()
  next.unmount()
  expect(style.overflow).toBe('hidden')
  await first.setProps({ open: false })
  expect(style.overflow).toBe('auto')
  expect(document.activeElement).toBe(trigger)
})

it('tracks exclusive breakpoints and detaches its listener', async () => {
  const media = Object.assign(new EventTarget(), { matches: true })
  const remove = vi.spyOn(media, 'removeEventListener')
  const match = vi.fn(() => media)
  vi.stubGlobal('matchMedia', match)
  const wrapper = mount({ setup: () => ({ narrow: useBreakpoint('lg') }), template: '<div>{{ narrow }}</div>' })
  await nextTick()
  expect(match).toHaveBeenCalledWith('(width < 64rem)')
  expect(wrapper.text()).toBe('true')
  media.matches = false
  media.dispatchEvent(new Event('change'))
  await nextTick()
  expect(wrapper.text()).toBe('false')
  wrapper.unmount()
  expect(remove).toHaveBeenCalledOnce()
})

it('accepts named sidebar breakpoints and preserves custom CSS lengths', async () => {
  const match = vi.fn(() => Object.assign(new EventTarget(), { matches: false }))
  vi.stubGlobal('matchMedia', match)
  const wrapper = mount(MySidebar, { props: { drawerBelow: 'md' } })
  expect(match).toHaveBeenLastCalledWith('(width < 48rem)')
  await wrapper.setProps({ drawerBelow: '721px' })
  expect(match).toHaveBeenLastCalledWith('(width < 721px)')
})
