import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { defineComponent, ref } from 'vue'
import { afterEach, expect, it, vi } from 'vitest'
import MyChip from '../components/MyChip.vue'
import MyChipGroup from '../components/MyChipGroup.vue'
import MyCard from '../components/MyCard.vue'
import MyCapsule from '../components/MyCapsule.vue'
import MyModal from '../components/MyModal.vue'
import MySegmented from '../components/MySegmented.vue'
import MySplitLayout from '../components/MySplitLayout.vue'
import MySidebar from '../components/MySidebar.vue'
import MyAppShell from '../components/MyAppShell.vue'

enableAutoUnmount(afterEach)
afterEach(() => vi.unstubAllGlobals())

it('keeps one built-in close button outside custom header content and the scrolling body', async () => {
  const modal = mount(MyModal, {
    props: { open: true, title: 'Apps', closeLabel: 'Dismiss' },
    slots: { header: '<div><h3>Apps</h3><input type="search"></div>' },
  })
  const panel = document.querySelector('.my-modal-panel')!
  const close = panel.querySelector<HTMLButtonElement>('.my-modal-close')!
  expect(panel.querySelectorAll('button')).toHaveLength(1)
  expect(close.getAttribute('aria-label')).toBe('Dismiss')
  expect(close.parentElement).toBe(panel.querySelector('h3')!.parentElement!.parentElement)
  expect(modal.vm.body?.contains(close)).toBe(false)
  await modal.setProps({ closeDisabled: true })
  close.click()
  expect(modal.emitted('update:open')).toBeUndefined()
  await modal.setProps({ closeDisabled: false })
  close.click()
  expect(modal.emitted('update:open')).toEqual([[false]])
})

it('hides only the close control, without an empty header or disabling Escape', async () => {
  const modal = mount(MyModal, { props: { open: true, showClose: false } })
  const panel = document.querySelector('.my-modal-panel')!
  expect(panel.firstElementChild).toBe(modal.vm.body)
  await modal.setProps({ showClose: true })
  expect(panel.querySelector('.my-modal-close')).not.toBeNull()
  await modal.setProps({ title: 'Options', showClose: false })
  expect(panel.textContent).toContain('Options')
  expect(panel.querySelector('button')).toBeNull()
  panel.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
  expect(modal.emitted('update:open')).toEqual([[false]])
})

it('limits per-dialog opacity to its own tint and falls back on invalid input', async () => {
  const dialog = mount(MyModal, { props: { open: true } })
  const panel = document.querySelector<HTMLElement>('.my-modal-panel')!
  const opacity = () => panel.style.getPropertyValue('--my-modal-opacity')
  expect(opacity()).toBe('')
  for (const [input, output] of [[-1, '0'], [0.94, '0.94'], [2, '1'], [NaN, '']] as const) {
    await dialog.setProps({ surfaceOpacity: input })
    expect(opacity()).toBe(output)
    expect(panel.style.opacity).toBe('')
    expect(panel.parentElement!.style.getPropertyValue('--my-modal-opacity')).toBe('')
  }
})

it('labels grouped filters and capsule controls without adding nested surfaces', () => {
  const group = mount(MyChipGroup, { props: { label: 'Category' }, slots: { default: MyChip } })
  expect(group.get('[role=group]').attributes('aria-label')).toBe('Category')
  expect(group.get('button').attributes('aria-pressed')).toBe('false')
  expect(group.getComponent(MyChip).vm.el).toBe(group.get('button').element)
  const capsule = mount(MyCapsule, { props: { label: 'Edit', glass: true } })
  expect(capsule.get('[role=group]').attributes('aria-label')).toBe('Edit')
  const card = mount(MyCard, { props: { bodyClass: 'list' }, slots: { default: 'items' } })
  expect(card.get('.my-card-body').classes()).toContain('list')
})

it('preserves tab names, roving focus and keyboard selection for icon-only segments', async () => {
  const tabs = mount(MySegmented, {
    attachTo: document.body,
    props: { modelValue: 'list', iconOnly: true, options: [
      { value: 'list', label: 'List' }, { value: 'grid', label: 'Grid', ariaLabel: 'Grid view' },
    ] },
  })
  const [list, grid] = tabs.findAll('button')
  expect(list!.text()).toBe('')
  expect(list!.attributes('aria-label')).toBe('List')
  expect(grid!.attributes('aria-label')).toBe('Grid view')
  expect(grid!.attributes('tabindex')).toBe('-1')
  await list!.trigger('keydown', { key: 'ArrowLeft' })
  expect(document.activeElement).toBe(grid!.element)
  await tabs.setProps({ modelValue: 'grid' })
  expect(grid!.attributes('tabindex')).toBe('0')
  await grid!.trigger('keydown', { key: 'Home' })
  expect(tabs.emitted('update:modelValue')).toEqual([['grid'], ['list']])
})

it('supports independent mobile app height and a bottom inset', () => {
  const shell = mount(MyAppShell, { props: { mobileFlex: true, mobileBottom: '40px' } })
  const main = shell.get('main')
  expect(main.attributes('data-mobile-flex')).toBe('true')
  expect(main.attributes('data-flex')).toBeUndefined()
  expect(main.element.style.getPropertyValue('--my-mobile-bottom')).toBe('40px')
})

it('locks only the local split during a drawer, restores focus and clears mobile state on resize', async () => {
  const media = Object.assign(new EventTarget(), { matches: false })
  vi.stubGlobal('matchMedia', () => media)
  const view = mount(defineComponent({
    components: { MySplitLayout, MySidebar },
    setup: () => ({ open: ref(false) }),
    template: `<MySplitLayout overflow="visible" main-overflow="auto">
      <template #left>
        <MySidebar v-model:mobile-open="open" drawer-below="48rem" collapsed collapsed-width="60px" aria-label="Topics">
          <button>Choice</button>
        </MySidebar>
      </template>
      <button @click="open = true">Open</button>
    </MySplitLayout>`,
  }), { attachTo: document.body })
  const sidebar = view.get('aside')
  const main = view.get('.my-split-main')
  const trigger = main.get('button')
  expect(view.element.style.overflow).toBe('visible')
  expect(main.attributes('style')).toContain('overflow: auto')
  expect(sidebar.attributes('aria-label')).toBe('Topics')
  expect(sidebar.attributes('data-compact')).toBe('true')
  expect(sidebar.attributes('style')).toContain('60px')
  media.dispatchEvent(Object.assign(new Event('change'), { matches: true }))
  await flushPromises()
  expect(sidebar.attributes('inert')).toBeDefined()
  trigger.element.focus()
  await trigger.trigger('click')
  await flushPromises()
  expect(main.attributes('inert')).toBeDefined()
  expect(sidebar.get('button').element).toBe(document.activeElement)
  await sidebar.get('button').trigger('keydown', { key: 'Escape' })
  await flushPromises()
  expect(main.attributes('inert')).toBeUndefined()
  expect(document.activeElement).toBe(trigger.element)
  await trigger.trigger('click')
  media.dispatchEvent(Object.assign(new Event('change'), { matches: false }))
  await flushPromises()
  expect(view.vm.open).toBe(false)
  expect(view.find('.my-sidebar-backdrop').exists()).toBe(false)
  expect(main.attributes('inert')).toBeUndefined()
})
