import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, expect, it, vi } from 'vitest'
import MyNotificationBell from '../components/MyNotificationBell.vue'

enableAutoUnmount(afterEach)
afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  document.body.replaceChildren()
})

// jsdom does not lay out a teleported element. Simulate its measured border box
// after the component applies the available width and height.
async function openBell(anchor: DOMRect, size = { width: 360, height: 200 }) {
  const wrapper = mount(MyNotificationBell, { attachTo: document.body, props: { items: [] } })
  const measure = vi.spyOn(wrapper.element, 'getBoundingClientRect').mockReturnValue(anchor)
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
    if (this.getAttribute('role') !== 'dialog') return new DOMRect()
    return new DOMRect(0, 0, Math.min(size.width, parseFloat(this.style.maxWidth) || size.width),
      Math.min(size.height, parseFloat(this.style.maxHeight) || size.height))
  })
  await wrapper.get('button').trigger('click')
  const panel = document.querySelector<HTMLElement>('[role="dialog"]')!
  return { wrapper, panel, measure }
}

it('keeps the feed on screen when actions follow the bell and realigns on scroll and resize', async () => {
  vi.stubGlobal('innerWidth', 390)
  const anchor = new DOMRect(206, 20, 28, 28)
  const { panel, wrapper, measure } = await openBell(anchor)
  expect(panel.style.position).toBe('fixed')
  expect(panel.style.left).toBe('12px')
  expect(panel.style.top).toBe('58px')
  measure.mockClear()
  panel.querySelector('.my-notify-list')!.dispatchEvent(new Event('scroll'))
  expect(measure).not.toHaveBeenCalled()

  vi.stubGlobal('innerWidth', 1024)
  anchor.x = 850
  window.dispatchEvent(new Event('resize'))
  expect(panel.style.left).toBe('518px')
  anchor.x = 992
  anchor.y = 8
  wrapper.element.dispatchEvent(new Event('scroll'))
  expect(panel.style.left).toBe('652px')
  expect(panel.style.top).toBe('46px')

  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
  await wrapper.vm.$nextTick()
  expect(wrapper.emitted('open-change')).toEqual([[true], [false]])
  measure.mockClear()
  window.dispatchEvent(new Event('resize'))
  window.dispatchEvent(new Event('scroll'))
  expect(measure).not.toHaveBeenCalled()
})

it('respects all four safe insets when the visual viewport shrinks or pans', async () => {
  const viewport = Object.assign(new EventTarget(), { width: 390, height: 680, offsetLeft: 17, offsetTop: 70 })
  vi.stubGlobal('visualViewport', viewport)
  const { panel, wrapper, measure } = await openBell(new DOMRect(280, 350, 28, 28), { width: 480, height: 460 })
  panel.style.setProperty('--my-safe-left', '16px')
  panel.style.setProperty('--my-safe-right', '8px')
  panel.style.setProperty('--my-safe-top', '22px')
  panel.style.setProperty('--my-safe-bottom', '6px')
  viewport.width = 320
  viewport.height = 320
  viewport.dispatchEvent(new Event('resize'))
  expect(panel.style.maxWidth).toBe('272px')
  expect(panel.style.left).toBe('45px')
  expect(panel.style.maxHeight).toBe('236px')
  expect(panel.style.top).toBe('104px')

  viewport.offsetTop = 310
  viewport.dispatchEvent(new Event('scroll'))
  expect(panel.style.maxHeight).toBe('224px')
  expect(panel.style.top).toBe('388px')
  wrapper.unmount()
  measure.mockClear()
  viewport.dispatchEvent(new Event('scroll'))
  viewport.dispatchEvent(new Event('resize'))
  expect(measure).not.toHaveBeenCalled()
})

it('repositions when asynchronous content grows and releases observers on close', async () => {
  const observers = new Map<Element, () => void>()
  vi.stubGlobal('ResizeObserver', class {
    constructor(private resize: () => void) {}
    observe(el: Element) { observers.set(el, this.resize) }
    disconnect() {
      for (const [el, resize] of observers) if (resize === this.resize) observers.delete(el)
    }
  })
  vi.stubGlobal('innerHeight', 700)
  const size = { width: 220, height: 100 }
  const { wrapper, panel } = await openBell(new DOMRect(540, 500, 28, 28), size)
  expect(panel.style.left).toBe('348px')
  expect(panel.style.top).toBe('538px')
  size.width = 320
  size.height = 280
  observers.get(panel)!()
  expect(panel.style.left).toBe('248px')
  expect(panel.style.top).toBe('210px')
  await wrapper.get('button').trigger('click')
  expect(observers.has(panel)).toBe(false)
  expect(observers.has(wrapper.element)).toBe(false)
})
