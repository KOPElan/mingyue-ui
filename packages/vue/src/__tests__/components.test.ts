import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import MyButton from '../components/MyButton.vue'
import MyModal from '../components/MyModal.vue'
import MyRange from '../components/MyRange.vue'
import MySearchInput from '../components/MySearchInput.vue'
import MySidebar from '../components/MySidebar.vue'
import MyToastContainer from '../components/MyToastContainer.vue'
import { useToast } from '../composables/useToast'

describe('@mingyue-ui/vue components', () => {
  afterEach(() => {
    useToast().clear()
    document.body.innerHTML = ''
  })

  it('MyButton renders data-variant, data-size, and spinner when loading', () => {
    const wrapper = mount(MyButton, {
      props: { variant: 'primary', size: 'sm', loading: true },
      slots: { default: 'Save' },
    })
    expect(wrapper.attributes('data-variant')).toBe('primary')
    expect(wrapper.attributes('data-size')).toBe('sm')
    expect(wrapper.attributes('disabled')).toBeDefined()
    expect(wrapper.find('.my-spinner').exists()).toBe(true)
    expect(wrapper.text()).toContain('Save')
  })

  it('MyRange computes --my-range-pct and emits numeric updates', async () => {
    const wrapper = mount(MyRange, {
      props: { modelValue: 20, min: 0, max: 80 },
    })
    expect(wrapper.attributes('style')).toContain('--my-range-pct: 25%')
    ;(wrapper.element as HTMLInputElement).value = '60'
    await wrapper.trigger('input')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([60])
  })

  it('MySearchInput clears text and emits clear event', async () => {
    const wrapper = mount(MySearchInput, {
      props: { modelValue: 'mingyue', clearLabel: 'Clear' },
    })
    const clearBtn = wrapper.find('button[aria-label="Clear"]')
    expect(clearBtn.exists()).toBe(true)
    await clearBtn.trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([''])
    expect(wrapper.emitted('clear')).toHaveLength(1)
  })

  it('MyModal teleports into body without blur on backdrop and closes on Escape', async () => {
    const wrapper = mount(MyModal, {
      props: { open: true, title: 'Confirm' },
      slots: { default: 'Body' },
    })
    const backdrop = document.body.querySelector('.my-modal-backdrop')
    expect(backdrop).not.toBeNull()
    expect(backdrop?.querySelector('.my-glass-popover')?.textContent).toContain('Confirm')

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    expect(wrapper.emitted('update:open')?.[0]).toEqual([false])
    wrapper.unmount()
  })

  it('MySidebar toggles collapsed and drawer states cleanly', async () => {
    const wrapper = mount(MySidebar, {
      props: { side: 'right', collapsed: true, drawer: false },
      slots: { default: 'Summary' },
    })
    expect(wrapper.find('aside.my-sidebar').attributes('data-side')).toBe('right')
    expect(wrapper.find('aside.my-sidebar').attributes('data-collapsed')).toBe('true')

    await wrapper.setProps({ collapsed: false, drawer: true, mobileOpen: true })
    expect(wrapper.find('.my-sidebar-backdrop').exists()).toBe(true)
    await wrapper.find('.my-sidebar-backdrop').trigger('click')
    expect(wrapper.emitted('update:mobileOpen')?.[0]).toEqual([false])
  })

  it('useToast pushes and dismisses items inside MyToastContainer', async () => {
    const toast = useToast()
    const wrapper = mount(MyToastContainer)
    const id = toast.success('Saved!', 0)
    await wrapper.vm.$nextTick()

    const node = document.body.querySelector('.my-toast[data-tone="success"]')
    expect(node).not.toBeNull()
    expect(node?.textContent).toContain('Saved!')

    toast.remove(id)
    await wrapper.vm.$nextTick()
    expect(document.body.querySelector('.my-toast')).toBeNull()
    wrapper.unmount()
  })
})
