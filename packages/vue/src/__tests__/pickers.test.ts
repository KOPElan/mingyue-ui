import { afterEach, expect, it } from 'vitest'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import MyDatePicker from '../components/MyDatePicker.vue'
import MySearchSelect from '../components/MySearchSelect.vue'
import MyForm from '../components/MyForm.vue'
import MyFormField from '../components/MyFormField.vue'

enableAutoUnmount(afterEach)
afterEach(() => document.body.replaceChildren())
const panel = () => document.querySelector('.my-popover')
const button = (name: string) => document.querySelector<HTMLButtonElement>('button[aria-label="' + name + '"]')!
async function key(key: string) {
  document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
  await nextTick()
}

it('navigates leap days by keyboard and commits a native date in range', async () => {
  const field = mount(MyDatePicker, { attachTo: document.body,
    props: { modelValue: '2028-01-31', min: '2028-01-01', max: '2028-03-01' } })
  await field.get('button').trigger('click')
  await nextTick()
  expect(document.activeElement).toBe(button('2028-01-31'))
  expect(button('上个月').disabled).toBe(true)
  await key('PageDown')
  expect(document.activeElement).toBe(button('2028-02-29'))
  await key('ArrowRight')
  await key('ArrowRight')
  expect(document.activeElement).toBe(button('2028-03-01'))
  expect(button('2028-03-02').disabled).toBe(true)
  button('2028-03-01').click()
  await nextTick()
  expect(field.emitted('update:modelValue')).toEqual([['2028-03-01']])
  expect(panel()).toBeNull()
})

it('keeps date-time changes pending, clamps the boundary time and cancels on Escape', async () => {
  const field = mount(MyDatePicker, { attachTo: document.body,
    props: { type: 'datetime-local', modelValue: '2028-02-27T16:30', max: '2028-02-29T12:15', clearable: true } })
  const trigger = field.get('[aria-haspopup="dialog"]')
  await trigger.trigger('click')
  button('2028-02-29').click()
  await nextTick()
  expect(panel()?.querySelector('input')?.value).toBe('12:15')
  expect(field.emitted('update:modelValue')).toBeUndefined()
  await key('Escape')
  expect(panel()).toBeNull()
  expect(document.activeElement).toBe(trigger.element)
  await trigger.trigger('click')
  button('2028-02-29').click()
  await nextTick()
  panel()!.querySelector<HTMLButtonElement>('[data-variant="primary"]')!.click()
  await nextTick()
  expect(field.emitted('update:modelValue')?.[0]).toEqual(['2028-02-29T12:15'])
  await field.get('[aria-label="清空"]').trigger('click')
  expect(field.emitted('update:modelValue')?.at(-1)).toEqual([''])
})

it('accepts time only, disables invalid times and respects read-only fields', async () => {
  const field = mount(MyDatePicker, { attachTo: document.body,
    props: { type: 'time', modelValue: '10:45', min: '11:00' } })
  await field.get('button').trigger('click')
  expect(panel()?.querySelector('.my-calendar-grid')).toBeNull()
  expect(panel()?.querySelector<HTMLButtonElement>('[data-variant="primary"]')?.disabled).toBe(true)
  await field.setProps({ readonly: true })
  expect(panel()).toBeNull()
  expect(field.get('button').element.disabled).toBe(true)
})

const options = [
  { label: '本地', value: 0, keywords: ['disk'] },
  { label: '只读', value: 1, keywords: ['disk'], disabled: true },
  { label: '相册', value: 'photos', keywords: ['disk'] },
  { label: '文档', value: 2 },
]
it('searches aliases, skips disabled items, keeps numeric zero and clears explicitly', async () => {
  const field = mount(MySearchSelect, { attachTo: document.body, props: { modelValue: 'photos', options, clearable: true } })
  const input = field.get('input')
  await input.trigger('click')
  await input.setValue('DISK')
  expect(panel()!.querySelectorAll('[role=option]')).toHaveLength(3)
  await input.trigger('keydown', { key: 'ArrowUp' })
  expect(document.getElementById(input.attributes('aria-activedescendant')!)?.textContent).toBe('本地')
  await input.trigger('keydown', { key: 'Enter', isComposing: true })
  expect(field.emitted('select')).toBeUndefined()
  await input.trigger('keydown', { key: 'Enter' })
  expect(field.emitted('select')?.[0]).toEqual([options[0]])
  expect(field.emitted('update:modelValue')?.[0]).toEqual([0])
  await field.setProps({ modelValue: 0 })
  expect(input.element.value).toBe('本地')
  await input.trigger('click')
  await input.setValue('unknown')
  expect(panel()?.textContent).toContain('没有匹配项')
  await key('Escape')
  expect(input.element.value).toBe('本地')
  await field.get('[aria-label="清空选择"]').trigger('click')
  expect(field.emitted('update:modelValue')?.at(-1)).toEqual([null])
})

it('submits only committed values and redirects required focus to the combobox', async () => {
  const host = mount({
    components: { MyForm, MyFormField, MySearchSelect },
    data: () => ({ options, choice: null }),
    template: `<MyForm>
      <MyFormField name="disk" for-id="disk" required v-slot="{ control }">
        <MySearchSelect v-model="choice" :options="options" v-bind="control"/>
      </MyFormField>
    </MyForm>`,
  }, { attachTo: document.body })
  await host.get('input').setValue('disk')
  await host.get('form').trigger('submit')
  expect(host.getComponent(MyForm).emitted('invalid')).toHaveLength(1)
  expect(document.activeElement).toBe(host.get('input').element)
  await host.get('input').trigger('click')
  await host.get('input').trigger('keydown', { key: 'Enter' })
  await nextTick()
  expect(host.find('[role=alert]').exists()).toBe(false)
  await host.get('form').trigger('submit')
  expect(Object.fromEntries(host.getComponent(MyForm).emitted('submit')![0][0] as FormData)).toEqual({ disk: '0' })
})

it.each([
  ['09:00', '09:00:00', '18:00', true],
  ['18:00:00', '09:00', '18:00', true],
  ['09:00:00.1', '09:00:00.100', '18:00', true],
  ['09:00', '09:00:00.001', '18:00', false],
  ['23:00', '23:00:00', '02:00', true],
  ['02:00:00', '23:00', '02:00', true],
  ['12:00', '23:00', '02:00:00', false],
] as const)('compares %s against %s through %s by time of day', async (modelValue, min, max, valid) => {
  const field = mount(MyDatePicker, { attachTo: document.body, props: { type: 'time', modelValue, min, max } })
  await field.get('button').trigger('click')
  expect(panel()!.querySelector<HTMLButtonElement>('[data-variant="primary"]')!.disabled).toBe(!valid)
})

it('keeps equivalent datetime bounds and clamps earlier times to the second', async () => {
  const field = mount(MyDatePicker, { attachTo: document.body,
    props: { type: 'datetime-local', modelValue: '2028-02-28T09:00', min: '2028-02-28T09:00:00' } })
  await field.get('button').trigger('click')
  expect(panel()!.querySelector('input')!.value).toBe('09:00')
  await field.setProps({ min: '2028-02-28T09:00:15' })
  await field.get('button').trigger('click')
  expect(panel()!.querySelector('input')!.value).toBe('09:00:15')
})
