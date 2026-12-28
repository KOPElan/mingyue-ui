import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, expect, it } from 'vitest'
import MyImagePreview from '../components/MyImagePreview.vue'
import MyModal from '../components/MyModal.vue'

enableAutoUnmount(afterEach)

it('exposes the live scroll body and scopes image keys to the top dialog', async () => {
  const parent = mount(MyModal, { props: { open: true, title: 'Install' } })
  expect(parent.vm.body).toBe(document.querySelector('.my-modal-body'))
  const initial = document.activeElement
  const preview = mount(MyImagePreview, {
    props: { open: true, src: '/image.png', index: 1, count: 3, showOriginal: true, nextLabel: 'Forward' },
  })
  const dialog = document.querySelectorAll<HTMLElement>('[role=dialog]')[1]!
  expect(dialog.textContent).toContain('2 / 3')
  expect(dialog.querySelector('a')?.getAttribute('href')).toBe('/image.png')
  dialog.querySelector<HTMLButtonElement>('[aria-label="Forward"]')!.click()
  dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }))
  expect(preview.emitted('step')).toEqual([[1], [-1]])
  dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
  expect(preview.emitted('update:open')).toEqual([[false]])
  expect(parent.emitted('update:open')).toBeUndefined()
  await preview.setProps({ open: false })
  expect(document.activeElement).toBe(initial)
  await parent.setProps({ open: false })
  expect(parent.vm.body).toBeNull()
})
