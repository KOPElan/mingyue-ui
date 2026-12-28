import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import { MyNavList, MyPageLayout, MyPreview } from '../index'

it('allocates columns only when the corresponding rail slots exist', () => {
  const page = mount(MyPageLayout, {
    props: { title: 'Preferences', description: 'Description' },
    slots: { default: 'Content', rail: 'Navigation', actions: 'Copy' },
  })
  expect(page.attributes('data-rail')).toBe('true')
  expect(page.attributes('data-aside')).toBeUndefined()
  expect(page.get('main h1').text()).toBe('Preferences')
  expect(page.get('main').text()).toContain('Content')
  expect(page.get('aside').text()).toBe('Navigation')
})

it('constrains only the stage and keeps preview actions outside it', async () => {
  const view = mount(MyPreview, {
    props: { title: 'Example', maxWidth: '375px' },
    slots: { actions: 'Switch', footer: 'Code', default: 'Preview' },
  })
  const stage = view.get('.my-preview-viewport')
  expect(stage.attributes('style')).toContain('375px')
  expect(stage.text()).toBe('Preview')
  expect(stage.attributes('data-my-density')).toBeUndefined()
  await view.setProps({ contentDensity: 'default' })
  expect(stage.attributes('data-my-density')).toBe('default')
  expect(view.attributes('data-my-density')).toBeUndefined()
  await view.setProps({ contentDensity: 'comfortable' })
  expect(stage.attributes('data-my-density')).toBe('comfortable')
  expect(view.get('header').text()).toContain('Switch')
  expect(view.get('footer').text()).toBe('Code')
  await view.setProps({ image: '/test.webp' })
  expect(stage.get('img.my-preview-wallpaper').attributes('alt')).toBe('')
})

it('expands the current group, follows model changes and supports native links', async () => {
  const list = mount(MyNavList, {
    props: {
      collapsible: true, modelValue: 'a', variant: 'solid',
      groups: [
        { id: 'one', label: 'One', items: [{ id: 'a', label: 'First', href: '#/a' }] },
        { id: 'two', label: 'Two', items: [{ id: 'b', label: 'Second', href: '#/b' }] },
      ],
    },
  })
  expect(list.get('a[aria-current]').attributes('href')).toBe('#/a')
  await list.get('a').trigger('click', { ctrlKey: true })
  expect(list.emitted('select')).toBeUndefined()
  await list.get('.my-nav-toggle').trigger('click')
  expect(list.find('a').exists()).toBe(false)
  await list.setProps({ modelValue: 'b' })
  expect(list.get('a[aria-current]').attributes('href')).toBe('#/b')
  await list.get('a').trigger('click')
  expect(list.emitted('update:modelValue')).toEqual([['b']])
})
