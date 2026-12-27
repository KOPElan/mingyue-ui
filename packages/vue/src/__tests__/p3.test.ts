import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import MyIconPicker from '../components/MyIconPicker.vue'
import MyNotificationBell from '../components/MyNotificationBell.vue'

describe('@mingyue-ui/vue P3 components', () => {
  afterEach(() => {
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  it('MyNotificationBell renders badge count (capped at 99+), opens feed, and emits actions', async () => {
    const items = [
      { id: 1, title: 'CPU 告警', message: '负载超过 90%', time: '10:20', level: 'warning' as const, read: false, clickable: true },
      { id: 2, title: '部署完成', message: '测试服已更新', time: '10:24', level: 'success' as const, read: true },
    ]
    const wrapper = mount(MyNotificationBell, { props: { items, variant: 'glass', compact: true } })
    expect(wrapper.find('button').classes()).toContain('my-glass')
    expect(wrapper.find('.my-notify-badge').text()).toBe('1')

    await wrapper.setProps({ unreadCount: 120 })
    expect(wrapper.find('.my-notify-badge').text()).toBe('99+')

    await wrapper.setProps({ unreadCount: undefined })
    await wrapper.find('button').trigger('click')
    await nextTick()

    expect(document.body.querySelector('[role="dialog"]')?.textContent).toContain('CPU 告警')
    const actionBtns = Array.from(document.body.querySelectorAll('button'))
    actionBtns.find((b) => b.textContent?.includes('全部已读'))?.click()
    expect(wrapper.emitted('mark-all-read')?.length).toBe(1)

    actionBtns.find((b) => b.textContent?.includes('清空'))?.click()
    expect(wrapper.emitted('clear')?.length).toBe(1)

    const clickableRow = document.body.querySelector('.my-notify-item[data-clickable="true"]') as HTMLElement
    clickableRow.click()
    expect(wrapper.emitted('select')?.[0]).toEqual([items[0]])
    wrapper.unmount()
  })

  it('MyIconPicker filters options, calls fetchOptions, and emits selection', async () => {
    const fetchOptions = vi.fn().mockResolvedValue([
      { value: 'di:docker', label: 'docker', group: '图标库' },
    ])
    const wrapper = mount(MyIconPicker, {
      props: {
        modelValue: 'folder',
        options: [
          { value: 'folder', label: '文件夹', group: '系统' },
          { value: 'terminal', label: '终端', group: '系统' },
        ],
        fetchOptions,
      },
    })

    await wrapper.find('input').trigger('focus')
    await nextTick()
    await nextTick()

    expect(fetchOptions).toHaveBeenCalledWith('folder')
    const opts = Array.from(document.body.querySelectorAll('[role="option"]')) as HTMLButtonElement[]
    expect(opts.length).toBe(2)

    const dockerOpt = opts.find((el) => el.textContent?.includes('docker'))!
    dockerOpt.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['di:docker'])
    wrapper.unmount()
  })
})
