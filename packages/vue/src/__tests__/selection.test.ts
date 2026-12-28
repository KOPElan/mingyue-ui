import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import MyDataTable from '../components/MyDataTable.vue'

it('uses stable keys for ranges, retains hidden selections and exposes the affected rows', async () => {
  const rows = ['a', 'b', 'c'].map(name => ({ name }))
  const wrapper = mount(MyDataTable, {
    attachTo: document.body,
    props: {
      rows, columns: [{ key: 'name', label: 'Name', class: 'wide' }], selectable: true,
      rowKey: row => row.name, selectedKeys: ['hidden'], preserveSelection: true, rangeSelection: true,
      rowSelectLabel: row => 'Select ' + row.name, selectAllLabel: 'All',
    },
    slots: { 'header-name': '<strong>File</strong>' },
  })
  expect(wrapper.get('th.wide strong').text()).toBe('File')
  expect(wrapper.get('td.wide').text()).toBe('a')
  async function click(name: string, shiftKey = false) {
    wrapper.get('input[aria-label="' + name + '"]').element.dispatchEvent(
      new MouseEvent('click', { bubbles: true, shiftKey }),
    )
    const keys = wrapper.emitted<[string[]]>('update:selectedKeys')!.at(-1)![0]
    await wrapper.setProps({ selectedKeys: keys })
    return keys
  }
  expect(await click('Select a')).toEqual(['hidden', 'a'])
  expect(await click('Select c', true)).toEqual(['hidden', 'a', 'b', 'c'])
  expect(wrapper.emitted('selection-change')?.at(-1)?.[0]).toMatchObject({
    scope: 'range', index: 2, key: 'c', keys: ['a', 'b', 'c'], event: { shiftKey: true },
  })
  expect(await click('All')).toEqual(['hidden'])
  expect(await click('All')).toEqual(['hidden', 'a', 'b', 'c'])
  await wrapper.setProps({ rows: rows.slice(0, 2) })
  expect(await click('Select a', true)).toEqual(['hidden', 'b', 'c'])
  wrapper.unmount()
})
