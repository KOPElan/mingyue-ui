import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import MyAvatar from '../components/MyAvatar.vue'
import MyAvatarGroup from '../components/MyAvatarGroup.vue'
import MyDataTable from '../components/MyDataTable.vue'
import MyEmptyState from '../components/MyEmptyState.vue'
import MyPagination from '../components/MyPagination.vue'

describe('@mingyue-ui/vue P2 components', () => {
  it('MyPagination renders ellipsis for large totals and emits page changes', async () => {
    const wrapper = mount(MyPagination, {
      props: { page: 1, total: 200, pageSize: 20 },
    })

    expect(wrapper.text()).toContain('共 200 条')
    expect(wrapper.find('.my-page-ellipsis').exists()).toBe(true)
    expect(wrapper.find('button[aria-label="上一页"]').attributes('disabled')).toBeDefined()

    await wrapper.find('button[aria-label="下一页"]').trigger('click')
    expect(wrapper.emitted('update:page')?.[0]).toEqual([2])
    expect(wrapper.emitted('change')?.[0]).toEqual([2])
  })

  it('MyAvatar renders initials + status dot and MyAvatarGroup caps visible items with +N', () => {
    const single = mount(MyAvatar, {
      props: { name: 'Elan Wang', tone: 'blue', status: 'online', shape: 'squircle' },
    })
    expect(single.text()).toBe('EW')
    expect(single.find('.my-avatar').attributes('data-shape')).toBe('squircle')
    expect(single.find('.my-avatar-dot').attributes('data-status')).toBe('online')

    const group = mount(MyAvatarGroup, {
      props: {
        max: 2,
        items: [
          { id: 1, name: 'Alice', tone: 'blue' },
          { id: 2, name: 'Bob', tone: 'violet' },
          { id: 3, name: 'Carol', tone: 'emerald' },
          { id: 4, name: 'Dave', tone: 'amber' },
        ],
      },
    })
    expect(group.findAll('.my-avatar').length).toBe(3)
    expect(group.text()).toContain('+2')
  })

  it('MyEmptyState renders title, description, icon, and actions slots', () => {
    const wrapper = mount(MyEmptyState, {
      props: { title: '没有任务', description: '点击右上角创建新任务' },
      slots: {
        icon: '<span data-test="ico">!</span>',
        actions: '<button type="button">新建</button>',
      },
    })
    expect(wrapper.find('[data-test="ico"]').exists()).toBe(true)
    expect(wrapper.text()).toContain('没有任务')
    expect(wrapper.text()).toContain('点击右上角创建新任务')
    expect(wrapper.find('button').text()).toBe('新建')
  })

  it('MyDataTable supports custom cell slots, select-all, row toggle, and empty state', async () => {
    const columns = [
      { key: 'name', label: '名称', minWidth: '140px' },
      { key: 'status', label: '状态' },
    ]
    const rows = [
      { id: 'a', name: 'docs', status: 'ok' },
      { id: 'b', name: 'playground', status: 'ok' },
    ]

    const wrapper = mount(MyDataTable, {
      props: { columns, rows, selectable: true, selectedKeys: [], minWidth: '680px' },
      slots: {
        'cell-name': '<template #cell-name="{ value }"><strong>{{ value }}</strong></template>',
      },
    })

    expect(wrapper.find('table').attributes('style')).toContain('min-width: 680px')
    expect(wrapper.findAll('thead th')[1].attributes('style')).toContain('min-width: 140px')
    expect(wrapper.find('strong').text()).toBe('docs')
    await wrapper.find('input[aria-label="全选"]').trigger('change')
    expect(wrapper.emitted('update:selectedKeys')?.[0]).toEqual([['a', 'b']])

    await wrapper.find('input[aria-label="选择第 1 行"]').trigger('change')
    expect(wrapper.emitted('update:selectedKeys')?.[1]).toEqual([['a']])

    await wrapper.setProps({ rows: [] })
    expect(wrapper.text()).toContain('暂无数据')
  })
})
