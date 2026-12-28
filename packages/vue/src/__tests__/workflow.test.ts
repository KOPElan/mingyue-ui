import { afterEach, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import MyCascader from '../components/MyCascader.vue'
import MyForm from '../components/MyForm.vue'
import MyFormField from '../components/MyFormField.vue'
import MyCollapse from '../components/MyCollapse.vue'
import MySteps from '../components/MySteps.vue'
import MyActionSheet from '../components/MyActionSheet.vue'

enableAutoUnmount(afterEach)
afterEach(() => document.body.replaceChildren())
const options = [
  { label: 'Home', value: 'home', children: [
    { label: 'Unavailable', value: 1, disabled: true },
    { label: 'Documents', value: 0 },
  ] },
  { label: 'Backup', value: 2 },
]
async function key(key: string) {
  document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
  await nextTick()
  await nextTick()
}
it('drills down, skips disabled items, goes back and commits only a complete path', async () => {
  const field = mount(MyCascader, { attachTo: document.body, props: { options, clearable: true } })
  const trigger = field.get('.my-cascader-trigger')
  await trigger.trigger('click')
  await nextTick()
  await key('ArrowRight')
  expect(document.activeElement?.textContent).toContain('Documents')
  expect(field.emitted('update:modelValue')).toBeUndefined()
  await key('ArrowLeft')
  expect(document.activeElement?.textContent).toContain('Home')
  await key('ArrowRight')
  ;(document.activeElement as HTMLButtonElement).click()
  await nextTick()
  expect(field.emitted('update:modelValue')).toEqual([[['home', 0]]])
  expect(trigger.text()).toContain('Home / Documents')
  await trigger.trigger('click')
  await nextTick()
  await key('ArrowLeft')
  await key('Escape')
  expect(document.activeElement).toBe(trigger.element)
  expect(field.emitted('select')).toHaveLength(1)
  await field.get('[aria-label="清空选择"]').trigger('click')
  expect(field.emitted('update:modelValue')?.at(-1)).toEqual([[]])
})

it('focuses a missing required path and submits leaf 0 with MyForm', async () => {
  const host = mount({
    components: { MyForm, MyFormField, MyCascader },
    data: () => ({ options, path: [] }),
    template: `<MyForm><MyFormField name="folder" for-id="dest" required v-slot="{ control }">
      <MyCascader v-model="path" v-bind="control" :options="options" />
    </MyFormField></MyForm>`,
  }, { attachTo: document.body })
  const form = host.get('form')
  await form.trigger('submit')
  expect(document.activeElement).toBe(host.get('#dest').element)
  expect(host.find('[role=alert]').exists()).toBe(true)
  await host.get('#dest').trigger('click')
  await nextTick()
  await key('ArrowRight')
  await key('ArrowRight')
  await form.trigger('submit')
  const values = host.getComponent(MyForm).emitted('submit')![0][0] as FormData
  expect(values.get('folder')).toBe('0')
})

const items = [{ key: 0, title: 'One' }, { key: 1, title: 'Two', disabled: true }, { key: 2, title: 'Three' }]
it('supports multiple panels and single-panel mode without remounting contents', async () => {
  const view = mount(MyCollapse, { attachTo: document.body, props: { items }, slots: { default: '<input />' } })
  const toggles = view.findAll('button')
  await toggles[0].trigger('click')
  await view.get('input').setValue('retained')
  await toggles[0].trigger('keydown', { key: 'ArrowDown' })
  expect(document.activeElement).toBe(toggles[2].element)
  await toggles[2].trigger('click')
  expect(view.findAll('[aria-expanded=true]')).toHaveLength(2)
  await view.setProps({ accordion: true })
  expect(view.findAll('[aria-expanded=true]')).toHaveLength(1)
  await toggles[2].trigger('click')
  expect(view.emitted('update:modelValue')?.at(-1)).toEqual([[2]])
  expect(view.get('.my-collapse-body').attributes()).toHaveProperty('hidden')
  await toggles[0].trigger('click')
  expect(view.get('input').element.value).toBe('retained')
})

it('supports passive and clickable progress with explicit error states', async () => {
  const view = mount(MySteps, { props: { items, modelValue: 1 } })
  expect(view.find('button').exists()).toBe(false)
  expect(view.get('[aria-current=step]').text()).toContain('Two')
  await view.setProps({ clickable: true, items: [{ ...items[0], status: 'error' }, ...items.slice(1)] })
  expect(view.get('li').attributes('data-state')).toBe('error')
  expect(view.findAll('button')[1].element.disabled).toBe(true)
  await view.findAll('button')[2].trigger('click')
  expect(view.emitted('update:modelValue')).toEqual([[2]])
})

it('distinguishes selection, cancellation and disabled sheet actions, restoring focus', async () => {
  const previous = document.body.appendChild(document.createElement('button'))
  previous.focus()
  const actions = [{ key: 'a', label: 'Disabled', disabled: true }, { key: 0, label: 'Remove', danger: true }]
  const sheet = mount(MyActionSheet, { attachTo: document.body, props: { open: true, actions, closeOnSelect: false } })
  await nextTick()
  const buttons = document.querySelectorAll<HTMLButtonElement>('.my-action-item')
  expect(document.activeElement).toBe(buttons[1])
  buttons[0].click()
  buttons[1].click()
  expect(sheet.emitted('select')).toEqual([[actions[1]]])
  expect(sheet.emitted('update:open')).toBeUndefined()
  await key('Escape')
  expect(sheet.emitted('cancel')).toHaveLength(1)
  expect(sheet.emitted('update:open')).toEqual([[false]])
  await sheet.setProps({ open: false })
  expect(document.activeElement).toBe(previous)
  await sheet.setProps({ open: true, closeOnSelect: true })
  document.querySelector<HTMLButtonElement>('.my-action-item:enabled')!.click()
  expect(sheet.emitted('update:open')).toHaveLength(2)
  expect(sheet.emitted('cancel')).toHaveLength(1)
})
