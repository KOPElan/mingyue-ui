import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, expect, it, vi } from 'vitest'
import MySegmented from '../components/MySegmented.vue'
import MyAppShell from '../components/MyAppShell.vue'
import MyRadioGroup from '../components/MyRadioGroup.vue'

const options = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }]
afterEach(() => vi.unstubAllGlobals())

it('measures the parent, keeps keyboard navigation, and never collapses icon-only tabs', async () => {
  let resize!: (width: number) => void
  const observe = vi.fn()
  const disconnect = vi.fn()
  vi.stubGlobal('ResizeObserver', class {
    constructor(callback: ResizeObserverCallback) {
      resize = width => callback([{ contentRect: { width } } as ResizeObserverEntry], this)
    }
    observe = observe
    disconnect = disconnect
    unobserve = vi.fn()
  })
  const group = mount(MySegmented, {
    props: { modelValue: 'a', options },
    slots: { 'item-icon': '<i>+</i>' },
  })
  expect(observe).not.toHaveBeenCalled()
  await group.setProps({ responsive: true })
  expect(observe).toHaveBeenCalledWith(group.element.parentElement)
  resize(320)
  await nextTick()
  expect(group.attributes('data-compact')).toBe('true')
  expect(group.findAll('.my-tab-icon')).toHaveLength(2)
  await group.get('[role=tab]').trigger('keydown', { key: 'End' })
  expect(group.emitted('update:modelValue')).toEqual([['b']])
  resize(384)
  await nextTick()
  expect(group.attributes('data-compact')).toBeUndefined()
  resize(260)
  await nextTick()
  await group.setProps({ iconOnly: true })
  expect(disconnect).toHaveBeenCalledOnce()
  expect(group.attributes('data-compact')).toBeUndefined()
  expect(group.get('[role=tab]').attributes('aria-label')).toBe('Alpha')
  expect(group.findAll('i')).toHaveLength(2)
  await group.setProps({ iconOnly: false })
  group.unmount()
  expect(disconnect).toHaveBeenCalledTimes(2)
})

it('opts in to compact title decoration without losing actions or the back event', async () => {
  const shell = mount(MyAppShell, {
    props: { title: 'Archive' },
    slots: { icon: '<svg/>', actions: '<button>Save</button>' },
  })
  expect(shell.find('.my-navbar-icon').exists()).toBe(false)
  await shell.setProps({ compactTitle: true })
  expect(shell.get('[data-compact-title] .my-navbar-icon svg')).toBeTruthy()
  expect(shell.get('h1').text()).toBe('Archive')
  expect(shell.get('[data-compact] button').text()).toBe('Save')
  await shell.get('[data-has-back] button').trigger('click')
  expect(shell.emitted('back')).toHaveLength(1)
  shell.unmount()
})

it('keeps native grouping, validation, disabled state and typed values for cards', async () => {
  const group = mount(MyRadioGroup, {
    props: {
      options: [{ value: 1, label: 'One', disabled: true }, { value: 2, label: 'Two' }],
      modelValue: 1, required: true, name: 'target', id: 'target-id', variant: 'card',
    },
    slots: { icon: '<template #icon="{ option }"><i>{{ option.value }}</i></template>' },
  })
  const inputs = group.findAll('input')
  expect(group.attributes('data-variant')).toBe('card')
  expect(inputs[0].element.disabled).toBe(true)
  expect(inputs[1].attributes('id')).toBe('target-id')
  expect(inputs[1].element.name).toBe('target')
  expect(inputs[1].element.required).toBe(true)
  expect(group.findAll('i')[1].text()).toBe('2')
  await inputs[1].setValue()
  expect(group.emitted('update:modelValue')).toEqual([[2]])
  group.unmount()
})
