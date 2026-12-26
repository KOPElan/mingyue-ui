import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import MyBreadcrumb from '../components/MyBreadcrumb.vue'
import MyCodeBlock from '../components/MyCodeBlock.vue'
import MyTooltip from '../components/MyTooltip.vue'

describe('@mingyue-ui/vue P0 components', () => {
  afterEach(() => {
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  it('MyTooltip shows teleported glass tooltip on hover and supports rich subtitle/badge', async () => {
    const wrapper = mount(MyTooltip, {
      props: {
        content: 'AI Agents',
        subtitle: '3 待审批事项',
        badge: 3,
        placement: 'right',
        delay: 0,
      },
      slots: {
        default: '<button type="button">Hover</button>',
      },
    })

    await wrapper.find('span').trigger('mouseenter')
    await nextTick()

    const tip = document.body.querySelector('[role="tooltip"]')
    expect(tip).not.toBeNull()
    expect(tip?.getAttribute('data-rich')).toBe('true')
    expect(tip?.textContent).toContain('AI Agents')
    expect(tip?.textContent).toContain('3 待审批事项')

    await wrapper.find('span').trigger('mouseleave')
    await nextTick()
    expect(document.body.querySelector('[role="tooltip"]')).toBeNull()
    wrapper.unmount()
  })

  it('MyBreadcrumb renders separators, marks current item, and emits select', async () => {
    const items = [
      { label: 'home', value: '/home' },
      { label: 'elan', value: '/home/elan' },
      { label: 'projects', value: '/home/elan/projects' },
    ]
    const wrapper = mount(MyBreadcrumb, {
      props: { items, capsule: true },
    })

    expect(wrapper.find('nav').classes()).toContain('my-capsule')
    expect(wrapper.findAll('.my-breadcrumb-sep').length).toBe(2)

    const buttons = wrapper.findAll('.my-breadcrumb-item')
    expect(buttons[2]?.attributes('aria-current')).toBe('page')

    await buttons[1]!.trigger('click')
    expect(wrapper.emitted('select')?.[0]).toEqual([items[1], 1])
  })

  it('MyCodeBlock renders header, calls clipboard.writeText, and flips copy state', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    })

    const wrapper = mount(MyCodeBlock, {
      props: {
        title: 'install.sh',
        language: 'bash',
        code: 'npm install @mingyue-ui/vue',
      },
    })

    expect(wrapper.text()).toContain('install.sh')
    expect(wrapper.text()).toContain('bash')

    await wrapper.find('button').trigger('click')
    await nextTick()
    await Promise.resolve()

    expect(writeText).toHaveBeenCalledWith('npm install @mingyue-ui/vue')
    expect(wrapper.emitted('copy')?.[0]).toEqual(['npm install @mingyue-ui/vue'])
    expect(wrapper.find('button').text()).toBe('已复制')
  })
})
