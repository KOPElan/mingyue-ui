import { afterEach, expect, it } from 'vitest'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import MyTree from '../components/MyTree.vue'
import MyDataTable from '../components/MyDataTable.vue'

enableAutoUnmount(afterEach)
afterEach(() => document.body.replaceChildren())

const nodes = [
  { key: 'root', label: 'Root', children: [
    { key: 'folder', label: 'Folder', children: [
      { key: 0, label: 'Zero' },
      { key: 1, label: 'One' },
    ] },
    { key: 2, label: 'Two' },
    { key: 3, label: 'Locked', disabled: true, children: [{ key: 4, label: 'Private' }] },
  ] },
]
it('propagates leaf keys through collapsed branches, skipping disabled descendants', async () => {
  const tree = mount(MyTree, { props: { nodes, checkable: true, checkedKeys: [0] } })
  const root = tree.get('[role=treeitem]')
  expect(root.attributes('aria-checked')).toBe('mixed')
  expect(tree.get('input').element.indeterminate).toBe(true)
  await root.trigger('keydown', { key: ' ' })
  expect(tree.emitted('update:checkedKeys')![0]).toEqual([[0, 1, 2]])
  expect(root.attributes('aria-checked')).toBe('true')
  await tree.get('input').trigger('click')
  expect(tree.emitted('update:checkedKeys')![1]).toEqual([[]])
  expect(tree.emitted('select')).toBeUndefined()
  expect(tree.emitted('update:expandedKeys')).toBeUndefined()
})

it('moves a single tab stop, expands branches and selects the numeric key zero', async () => {
  const tree = mount(MyTree, { attachTo: document.body, props: { nodes } })
  const root = tree.get('[role=treeitem]')
  await root.trigger('keydown', { key: 'ArrowRight' })
  expect(tree.emitted('update:expandedKeys')![0]).toEqual([['root']])
  await root.trigger('keydown', { key: 'ArrowRight' })
  const folder = tree.findAll('[role=treeitem]')[1]
  expect(document.activeElement).toBe(folder.element)
  await folder.trigger('keydown', { key: 'ArrowRight' })
  await folder.trigger('keydown', { key: 'ArrowDown' })
  const first = tree.findAll('[role=treeitem]')[2]
  expect(first.attributes('aria-level')).toBe('3')
  expect(tree.findAll('[tabindex="0"]')).toHaveLength(1)
  await first.trigger('keydown', { key: 'Enter' })
  expect(tree.emitted('update:modelValue')![0]).toEqual([0])
  await first.trigger('keydown', { key: 'ArrowLeft' })
  expect(document.activeElement).toBe(folder.element)
  await folder.trigger('keydown', { key: 'ArrowLeft' })
  expect(tree.text()).not.toContain('Zero')
  await tree.findAll('[role=treeitem]').at(-1)!.trigger('click')
  expect(tree.emitted('select')).toHaveLength(1)
  expect(tree.text()).not.toContain('Private')
})

it('opts into card labels without duplicating slots, selections, empty or loading rows', async () => {
  const table = mount(MyDataTable, {
    props: { rows: [{ id: 0, name: 'Backup' }], columns: [{ key: 'name', label: 'Task' }], selectable: true },
    slots: { 'cell-name': '<template #cell-name="{ value }"><button>{{ value }}</button></template>' },
  })
  expect(table.find('.my-table-caption').exists()).toBe(false)
  const cell = table.get('tbody button').element
  await table.setProps({ responsive: true, label: 'Jobs' })
  expect(table.classes()).toContain('my-table-responsive')
  expect(table.get('tbody .my-table-caption').text()).toBe('Task')
  expect(table.get('table').attributes('aria-label')).toBe('Jobs')
  expect(table.findAll('tbody button')).toHaveLength(1)
  expect(table.get('tbody button').element).toBe(cell)
  await table.get('tbody input').trigger('change')
  expect(table.emitted('update:selectedKeys')).toEqual([[[0]]])
  await table.setProps({ loading: true })
  expect(table.findAll('.my-skeleton')).toHaveLength(3)
  await table.setProps({ rows: [], loading: false })
  expect(table.findAll('.my-empty')).toHaveLength(1)
})

it('marks compact list cells without duplicating controls or changing the card default', async () => {
  const table = mount(MyDataTable, { props: {
    responsive: 'list', actionColumn: 'tools', selectable: true,
    columns: ['name', 'size', 'tools'].map(key => ({ key, label: key })),
    rows: [{ id: 1, name: 'Report', size: 42 }],
  } })
  expect(table.classes()).toContain('my-table-list')
  expect(table.findAll('tbody [data-part]').map(cell => cell.attributes('data-part')))
    .toEqual(['title', 'detail', 'actions'])
  expect(table.findAll('tbody input')).toHaveLength(1)
  await table.setProps({ responsive: true })
  expect(table.find('[data-part]').exists()).toBe(false)
})
