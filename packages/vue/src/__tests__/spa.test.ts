import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import MyCapsule from '../components/MyCapsule.vue'
import MyCard from '../components/MyCard.vue'
import MyNavbar from '../components/MyNavbar.vue'
import MyNavList from '../components/MyNavList.vue'
import MySegmented from '../components/MySegmented.vue'

describe('@mingyue-ui/vue SPA components', () => {
  it('MyNavbar renders unified and split variants and emits back', async () => {
    const unified = mount(MyNavbar, {
      props: { variant: 'unified', sticky: false, container: false },
      slots: {
        brand: '<span>Brand</span>',
        default: '<a class="my-navbar-link">Docs</a>',
        actions: '<button type="button">Action</button>',
      },
    })
    expect(unified.find('.my-navbar-pill').exists()).toBe(true)
    expect(unified.text()).toContain('Brand')
    expect(unified.text()).toContain('Docs')

    const split = mount(MyNavbar, {
      props: { variant: 'split', title: '共享管理', showBack: true, backLabel: '返回桌面' },
      slots: {
        center: '<div data-test="mid">Center</div>',
        actions: '<button type="button">Refresh</button>',
      },
    })
    expect(split.find('.my-navbar-split').exists()).toBe(true)
    expect(split.find('.my-navbar-segment').attributes('data-has-back')).toBe('true')
    expect(split.find('[data-test="mid"]').text()).toBe('Center')
    await split.find('button[aria-label="返回桌面"]').trigger('click')
    expect(split.emitted('back')).toHaveLength(1)
  })

  it('MyNavList renders groups, ignores disabled items, and emits selection', async () => {
    const wrapper = mount(MyNavList, {
      props: {
        modelValue: 'system',
        groups: [
          {
            label: '系统设置',
            items: [
              { id: 'system', label: '系统中心' },
              { id: 'portal', label: '门户设置', badge: '新' },
              { id: 'locked', label: '锁定项', disabled: true },
            ],
          },
        ],
      },
      slots: {
        header: '<span>返回门户桌面</span>',
        footer: '<span>v3.0.0</span>',
        'item-icon': '<template #item-icon="{ item }"><i :data-ico="item.id" /></template>',
      },
    })

    expect(wrapper.text()).toContain('返回门户桌面')
    expect(wrapper.text()).toContain('v3.0.0')
    expect(wrapper.find('[data-ico="system"]').exists()).toBe(true)

    const buttons = wrapper.findAll('.my-nav-item')
    expect(buttons[0].attributes('data-active')).toBe('true')
    expect(buttons[0].attributes('data-accent')).toBe('true')

    await buttons[2].trigger('click')
    expect(wrapper.emitted('select')).toBeUndefined()

    await buttons[1].trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['portal'])
    expect(wrapper.emitted('select')?.[0]).toEqual([{ id: 'portal', label: '门户设置', badge: '新' }])
  })

  it('MyCard supports panel and glass widget variants with custom slots', () => {
    const panelCard = mount(MyCard, {
      props: { title: '系统状态', subtitle: '实时数据', padding: 'sm' },
      slots: {
        default: '<div data-test="body">Custom Widget Content</div>',
        footer: '<span>linux/amd64</span>',
      },
    })
    expect(panelCard.find('.my-panel').exists()).toBe(true)
    expect(panelCard.find('.my-card').attributes('data-padding')).toBe('sm')
    expect(panelCard.find('[data-test="body"]').text()).toBe('Custom Widget Content')
    expect(panelCard.text()).toContain('linux/amd64')

    const glassCard = mount(MyCard, {
      props: { title: '处理器与系统负载', glass: true, hover: true },
      slots: {
        icon: '<span data-test="ico">CPU</span>',
        default: '<div>4.2%</div>',
      },
    })
    expect(glassCard.find('.my-glass').exists()).toBe(true)
    expect(glassCard.find('.my-glass-hover').exists()).toBe(true)
    expect(glassCard.find('[data-test="ico"]').text()).toBe('CPU')
  })

  it('MySegmented supports glass variant, sm size, item-icon slot, and count', async () => {
    const wrapper = mount(MySegmented, {
      props: {
        modelValue: 'smb',
        variant: 'glass',
        size: 'sm',
        options: [
          { value: 'smb', label: 'Samba 共享', count: 0 },
          { value: 'nfs', label: 'NFS 导出', count: 2 },
        ],
      },
      slots: {
        'item-icon': '<template #item-icon="{ option }"><i :data-seg="option.value" /></template>',
      },
    })

    expect(wrapper.find('.my-segmented').classes()).toContain('my-glass')
    expect(wrapper.find('.my-segmented').attributes('data-size')).toBe('sm')
    expect(wrapper.find('[data-seg="smb"]').exists()).toBe(true)
    expect(wrapper.text()).toContain('(0)')
    expect(wrapper.text()).toContain('(2)')

    await wrapper.findAll('.my-tab')[1].trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['nfs'])
  })

  it('MyCapsule supports glass and size props', () => {
    const crystal = mount(MyCapsule, {
      props: { size: 'sm' },
      slots: { default: '<button type="button">A</button>' },
    })
    expect(crystal.find('.my-capsule').exists()).toBe(true)
    expect(crystal.find('.my-capsule').attributes('data-size')).toBe('sm')

    const glass = mount(MyCapsule, {
      props: { glass: true, size: 'lg', hover: true },
      slots: { default: '<button type="button">B</button>' },
    })
    expect(glass.find('.my-glass.my-pill.my-capsule-glass').exists()).toBe(true)
    expect(glass.find('.my-glass-hover').exists()).toBe(true)
    expect(glass.find('.my-capsule-glass').attributes('data-size')).toBe('lg')
  })
})
