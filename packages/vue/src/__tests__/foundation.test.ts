import { afterEach, expect, it, vi } from 'vitest'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { h, nextTick, ref } from 'vue'
import MyTabs from '../components/MyTabs.vue'
import MyToolbar from '../components/MyToolbar.vue'
import MyList from '../components/MyList.vue'
import MyListItem from '../components/MyListItem.vue'
import MyPasswordInput from '../components/MyPasswordInput.vue'
import MyLoading from '../components/MyLoading.vue'
import MySkeleton from '../components/MySkeleton.vue'
import MyStatistic from '../components/MyStatistic.vue'
import MyResult from '../components/MyResult.vue'
import MyDatePicker from '../components/MyDatePicker.vue'
import MyPagination from '../components/MyPagination.vue'
import MyUpload from '../components/MyUpload.vue'
import { createMingYueLocale } from '../composables/locale'

enableAutoUnmount(afterEach)
afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  document.body.replaceChildren()
})

it('tabs skip disabled items, wrap and preserve panel controls', async () => {
  const items = [{ id: 'a', label: 'A' }, { id: 'b', label: 'B', disabled: true }, { id: 'c', label: 'C' }]
  const tabs = mount(MyTabs, { attachTo: document.body, props: { items },
    slots: { default: () => h('input') } })
  const buttons = tabs.findAll('button')
  const panels = tabs.findAll('[role="tabpanel"]')
  expect(buttons[0].attributes('aria-controls')).toBe(panels[0].attributes('id'))
  await panels[0].get('input').setValue('draft')
  await buttons[0].trigger('keydown', { key: 'ArrowRight' })
  expect(document.activeElement).toBe(buttons[2].element)
  expect(panels[0].attributes('hidden')).toBeDefined()
  await buttons[2].trigger('keydown', { key: 'ArrowRight' })
  expect(panels[0].get('input').element.value).toBe('draft')
  await buttons[0].trigger('keydown', { key: 'End' })
  await buttons[2].trigger('keydown', { key: 'Home' })
  expect(tabs.emitted('update:modelValue')).toEqual([['c'], ['a'], ['c'], ['a']])
})

it('measures overflow, keeps menu actions accessible, and disconnects on unmount', async () => {
  let width = 150
  let resize!: () => void
  const disconnect = vi.fn()
  vi.stubGlobal('ResizeObserver', class {
    constructor(cb: () => void) { resize = cb }
    observe() {}
    disconnect = disconnect
  })
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
    return { width: this.classList.contains('my-toolbar-area') ? width : 48 } as DOMRect
  })
  const actions = ['Copy', 'Move', 'Edit'].map(label => ({ id: label, label }))
  const bar = mount(MyToolbar, { attachTo: document.body, props: { actions } })
  await nextTick()
  expect(bar.find('[aria-haspopup="menu"]').exists()).toBe(false)
  width = 100
  resize()
  await nextTick()
  await bar.get('[aria-haspopup="menu"]').trigger('click')
  await nextTick()
  const entries = document.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')
  expect(entries).toHaveLength(2)
  entries[1].click()
  expect(bar.emitted('select')).toEqual([[actions[2]]])
  bar.unmount()
  expect(disconnect).toHaveBeenCalled()
})

it('list actions are not nested inside or forwarded to the main button', async () => {
  const select = vi.fn()
  const list = mount(MyList, { slots: { default: () => h(MyListItem,
    { title: 'Sync', clickable: true, onSelect: select }, { actions: () => h('button', 'Retry') }) } })
  expect(list.find('button button').exists()).toBe(false)
  await list.get('.my-list-actions button').trigger('click')
  expect(select).not.toHaveBeenCalled()
  await list.get('.my-list-main').trigger('click')
  expect(select).toHaveBeenCalledTimes(1)
})

it('forwards form attributes and masks a revealed password again on disable', async () => {
  const field = mount(MyPasswordInput, { props: { modelValue: '', strength: 35, invalid: true },
    attrs: { id: 'p', name: 'secret', 'aria-describedby': 'hint' } })
  const input = field.get('input')
  expect(input.attributes()).toMatchObject({ id: 'p', name: 'secret', type: 'password',
    'aria-describedby': 'hint', 'aria-invalid': 'true', autocomplete: 'current-password' })
  await input.setValue('test')
  expect(field.emitted('update:modelValue')).toEqual([['test']])
  await field.get('button').trigger('click')
  expect(input.attributes('type')).toBe('text')
  expect(field.get('meter').element.value).toBe(35)
  await field.setProps({ disabled: true })
  await field.setProps({ disabled: false })
  expect(input.attributes('type')).toBe('password')
})

it('locks only fullscreen loading and releases both content and scroll', async () => {
  const panel = mount(MyLoading, { attachTo: document.body, slots: { default: 'Backup' } })
  expect(panel.get('[inert]').text()).toBe('Backup')
  expect(panel.get('[role="status"]').text()).toBe('加载中')
  const before = document.documentElement.style.overflow
  await panel.setProps({ fullscreen: true })
  expect(document.documentElement.style.overflow).toBe('hidden')
  expect(document.activeElement?.getAttribute('role')).toBe('dialog')
  await panel.setProps({ active: false })
  expect(panel.find('[inert]').exists()).toBe(false)
  expect(document.documentElement.style.overflow).toBe(before)
})

it('renders skeleton dimensions and result slots', () => {
  const skeleton = mount(MySkeleton, { props: { kind: 'table', rows: 4, columns: 2, animated: false } })
  expect(skeleton.findAll('.my-skeleton')).toHaveLength(8)
  expect(skeleton.attributes('aria-hidden')).toBe('true')
  const result = mount(MyResult, { props: { title: 'Missing', status: '404' }, slots: { actions: 'Go home' } })
  expect(result.text()).toContain('404')
  expect(result.text()).toContain('Go home')
})

it('uses the app locale for figures and treats trend as percentage points', () => {
  const stat = mount(MyStatistic, { global: { plugins: [createMingYueLocale({ locale: 'en' })] },
    props: { label: 'Storage', value: 1234.56, format: { maximumFractionDigits: 1 }, trend: -2.3 } })
  expect(stat.text()).toContain('1,234.6')
  expect(stat.text()).toContain('↓ 2.3%')
})

it('resolves locale, dictionary overrides and explicit labels without leaking between apps', () => {
  const locale = createMingYueLocale({ locale: 'en', messages: { previous: 'Earlier', next: 'Later' } })
  const props = { page: 2, total: 80, nextLabel: 'More' }
  const pager = mount(MyPagination, { props, global: { plugins: [locale] } })
  expect(pager.text()).toContain('80 total')
  expect(pager.find('[aria-label="Earlier"]').exists()).toBe(true)
  expect(pager.find('[aria-label="More"]').exists()).toBe(true)
  expect(mount(MyPagination, { props }).text()).toContain('共 80 条')
  const upload = mount(MyUpload, { global: { plugins: [createMingYueLocale({ locale: 'zh-TW' })] } })
  expect(upload.text()).toContain('點選或拖入檔案')
})

it('aligns weekday names and the first date when overriding the calendar week start', async () => {
  const picker = mount(MyDatePicker, { attachTo: document.body, props: { modelValue: '2024-09-15' },
    global: { plugins: [createMingYueLocale({ locale: 'en' })] } })
  await picker.get('button').trigger('click')
  await nextTick()
  const day = () => document.querySelector('.my-calendar button[aria-label^="20"]')?.getAttribute('aria-label')
  expect(document.querySelector('.my-calendar')?.textContent).toContain('September 2024')
  expect(document.querySelector('.my-calendar')?.textContent).toContain('SunMon')
  expect(day()).toBe('2024-09-01')
  await picker.setProps({ firstDayOfWeek: 1 })
  expect(document.querySelector('.my-calendar')?.textContent).toContain('MonTue')
  expect(day()).toBe('2024-08-26')
})

it('reacts to app language changes in an open calendar and keeps component overrides', async () => {
  const language = ref<'en' | 'zh-CN'>('en')
  const global = { plugins: [createMingYueLocale({ locale: language })] }
  const picker = mount(MyDatePicker, { attachTo: document.body, global,
    props: { modelValue: '2024-09-15', width: '14rem' } })
  const pager = mount(MyPagination, { global, props: { page: 2, total: 80, nextLabel: 'Custom' } })
  expect((picker.element as HTMLElement).style.width).toBe('14rem')
  await picker.get('button').trigger('click')
  await nextTick()
  const calendar = () => document.querySelector('.my-calendar')!
  expect(calendar().textContent).toContain('SunMon')
  language.value = 'zh-CN'
  await nextTick()
  expect(calendar().textContent).toContain('一二三')
  expect(calendar().querySelector('[aria-label^="20"]')?.getAttribute('aria-label')).toBe('2024-08-26')
  expect(pager.text()).toContain('共 80 条')
  expect(pager.find('[aria-label="上一页"]').exists()).toBe(true)
  expect(pager.find('[aria-label="Custom"]').exists()).toBe(true)
})

it('uses priority to choose visible buttons and shares the icon slot with the menu', async () => {
  vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} })
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
    return { width: this.classList.contains('my-toolbar-area') ? 100 : 48 } as DOMRect
  })
  const actions = [{ id: 'a', label: 'Archive' }, { id: 'm', label: 'Move', priority: 10 }, { id: 'c', label: 'Copy' }]
  const bar = mount(MyToolbar, { attachTo: document.body, props: { actions },
    slots: { icon: ({ item }) => h('i', { 'data-icon': item.id }) } })
  await nextTick()
  expect(bar.get('.my-toolbar-row > button:not([data-overflow])').text()).toBe('Move')
  await bar.get('[aria-haspopup="menu"]').trigger('click')
  await nextTick()
  expect(document.querySelector('[role="menuitem"] i')?.getAttribute('data-icon')).toBe('a')
})
