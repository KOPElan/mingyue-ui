import { enableAutoUnmount, mount } from '@vue/test-utils'
import { h, nextTick } from 'vue'
import { afterEach, expect, it } from 'vitest'
import MyCheckbox from '../components/MyCheckbox.vue'
import MySwitch from '../components/MySwitch.vue'
import MyForm from '../components/MyForm.vue'
import MyFormField from '../components/MyFormField.vue'
import MyInput from '../components/MyInput.vue'
import MyPathInput from '../components/MyPathInput.vue'
import MyInputNumber from '../components/MyInputNumber.vue'
import MyRadioGroup from '../components/MyRadioGroup.vue'
import MyDescriptions from '../components/MyDescriptions.vue'
import MyText from '../components/MyText.vue'
import MyIcon from '../components/MyIcon.vue'
import MyDivider from '../components/MyDivider.vue'

enableAutoUnmount(afterEach)
afterEach(() => document.body.replaceChildren())

it('binds path labels, native submission and field messages to the input, keeping layout on the wrapper', async () => {
  const host = mount({
    components: { MyFormField, MyPathInput },
    data: () => ({ path: '', error: '' }),
    template: `<form>
      <MyFormField label="Folder" name="path" for-id="folder" required hint="Absolute path" :error="error" v-slot="{ control }">
        <MyPathInput class="layout" v-model="path" v-bind="control" />
      </MyFormField>
    </form>`,
  }, { attachTo: document.body })
  const input = host.get('input')
  expect(host.get('label').element.control).toBe(input.element)
  expect(host.get('.layout').attributes('id')).toBeUndefined()
  expect(input.element.required).toBe(true)
  expect(input.attributes('aria-describedby')).toBe('folder-message')
  expect(host.get('#folder-message').text()).toBe('Absolute path')
  await host.setData({ error: 'Missing folder' })
  expect(input.attributes('aria-invalid')).toBe('true')
  expect(host.get('#folder-message').text()).toBe('Missing folder')
  await host.setData({ error: '' })
  await input.setValue('/srv')
  expect(input.attributes('aria-invalid')).toBeUndefined()
  expect(new FormData(host.get('form').element).get('path')).toBe('/srv')
})

it('associates messages with fields and submits valid native values only', async () => {
  const host = mount({
    components: { MyForm, MyFormField, MyInput, MyInputNumber },
    data: () => ({ plan: '', count: 0 }),
    methods: {
      validate(data: FormData) {
        return String(data.get('plan')).trim() ? {} : { plan: 'Enter a name' }
      },
    },
    template: `<MyForm :validator="validate">
      <MyFormField label="Name" name="plan" for-id="title" required hint="Your plan" v-slot="{ control }">
        <MyInput v-bind="control" v-model="plan" />
      </MyFormField>
      <MyFormField name="copies" for-id="copies" v-slot="{ control }">
        <MyInputNumber v-bind="control" v-model="count" :min="1" required />
      </MyFormField>
      <input name="disabled" disabled required>
      <template #actions><button type="submit" name="action" value="save">Save</button></template>
    </MyForm>`,
  }, { attachTo: document.body })
  const form = host.getComponent(MyForm)
  const title = host.get('#title')
  expect(title.attributes('aria-describedby')).toBe('title-message')
  expect(host.get('label').attributes('for')).toBe('title')
  expect(host.get('#title-message').text()).toBe('Your plan')
  await host.get('form').trigger('submit')
  expect(form.emitted('submit')).toBeUndefined()
  expect(form.emitted('invalid')?.[0][0]).toMatchObject({ plan: 'Enter a name', copies: expect.any(String) })
  expect(document.activeElement).toBe(title.element)
  expect(host.get('#title-message').attributes('role')).toBe('alert')
  expect(title.attributes('aria-invalid')).toBe('true')
  await title.setValue('Backup')
  expect(host.get('#title-message').text()).toBe('Your plan')
  expect(title.attributes('aria-invalid')).toBeUndefined()
  expect(document.activeElement).toBe(title.element)
  await host.get('form').trigger('submit')
  expect(document.activeElement).toBe(host.get('#copies').element)
  await host.get('button[aria-label="增加"]').trigger('click')
  expect(host.find('[role="alert"]').exists()).toBe(false)
  await host.get('button[type="submit"]').trigger('click')
  const data = form.emitted('submit')?.[0][0] as FormData
  expect(Object.fromEntries(data)).toEqual({ plan: 'Backup', copies: '1', action: 'save' })
})

it('exposes manual validation, clears errors on reset and gates actions while busy', async () => {
  const form = mount(MyForm, { slots: { default: '<input required name="constructor">' } })
  expect(form.vm.validate()).toBe(false)
  expect(form.vm.errors.constructor).toEqual(expect.any(String))
  form.vm.clearErrors()
  expect(Object.keys(form.vm.errors)).toHaveLength(0)
  await form.setProps({ busy: true })
  await form.trigger('submit')
  await form.trigger('reset')
  expect(form.emitted('reset')).toBeUndefined()
  expect(form.emitted('invalid')).toBeUndefined()
  await form.setProps({ busy: false })
  await form.trigger('submit')
  expect(form.emitted('invalid')).toHaveLength(1)
  await form.trigger('reset')
  expect(form.vm.errors).toEqual({})
  expect(form.emitted('reset')).toHaveLength(1)
})

it('steps decimals, respects bounds and preserves zero and empty values', async () => {
  const wrapper = mount(MyInputNumber, {
    props: { modelValue: 0.2, min: 0, max: 0.3, step: 0.1 },
    attrs: { name: 'duration', id: 'seconds' },
  })
  const input = wrapper.get('input')
  const plus = wrapper.get('button[aria-label="增加"]')
  expect(input.attributes('name')).toBe('duration')
  await plus.trigger('click')
  expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([0.3])
  await wrapper.setProps({ modelValue: 0.3 })
  expect(plus.attributes()).toHaveProperty('disabled')
  await input.setValue('0')
  expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([0])
  await input.setValue('')
  expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([null])
  await wrapper.setProps({ modelValue: null, readonly: true })
  expect(wrapper.findAll('button').every(b => b.element.disabled)).toBe(true)
  await wrapper.setProps({ controls: false, disabled: true, readonly: false })
  expect(input.element.disabled).toBe(true)
  expect(wrapper.findAll('button')).toHaveLength(0)
})

it('keeps unnamed radio groups independent in the same form', async () => {
  const radio = () => h(MyRadioGroup, { modelValue: 1, options: [{ label: 'A', value: 1 }] })
  const host = mount({ render: () => h('form', [radio(), radio()]) }, { attachTo: document.body })
  await nextTick()
  const [a, b] = host.findAll('input')
  expect(a.element.name).not.toBe(b.element.name)
  expect(a.element.checked && b.element.checked).toBe(true)
})

it('retains zero in descriptions and exposes icon and separator semantics', async () => {
  const list = mount(MyDescriptions, { props: { items: [
    { key: 'count', label: 'Count', value: 0 }, { key: 'message', label: 'Message', value: null },
  ] } })
  expect(list.findAll('dd').map(d => d.text())).toEqual(['0', '—'])
  const icon = mount(MyIcon, { slots: { default: '<svg />' } })
  expect(icon.attributes('aria-hidden')).toBe('true')
  await icon.setProps({ label: 'Status' })
  expect(icon.attributes('role')).toBe('img')
  expect(icon.attributes('aria-hidden')).toBeUndefined()
  const divider = mount(MyDivider, { props: { vertical: true } })
  expect(divider.attributes('aria-orientation')).toBe('vertical')
  const text = mount(MyText, { props: { as: 'h2', size: 'section', tone: 'muted' } })
  expect(text.get('h2').attributes('data-tone')).toBe('muted')
})

it('forwards field bindings to checkbox, switch and radio inputs for native submission', async () => {
  const host = mount({
    components: { MyForm, MyFormField, MySwitch, MyCheckbox, MyRadioGroup },
    data: () => ({ enabled: false, terms: false, period: '' }),
    template: `<MyForm>
      <MyFormField for-id="enable" name="enabled" required v-slot="{ control }">
        <MySwitch v-bind="control" v-model="enabled" label="Enable" />
      </MyFormField>
      <MyFormField for-id="accept" name="terms" required v-slot="{ control }">
        <MyCheckbox v-bind="control" v-model="terms" label="Terms" value="yes" />
      </MyFormField>
      <MyFormField for-id="daily" name="period" required v-slot="{ control }" label="Frequency">
        <MyRadioGroup v-bind="control" v-model="period"
          :options="[{ label: 'Off', value: 0, disabled: true }, { label: 'Daily', value: 1 }]" />
      </MyFormField>
    </MyForm>`,
  })
  const form = host.getComponent(MyForm)
  await host.get('form').trigger('submit')
  expect(host.findAll('[role=alert]')).toHaveLength(3)
  expect(host.get('#enable').attributes('aria-invalid')).toBe('true')
  expect(host.get('#accept').attributes('aria-describedby')).toBe('accept-message')
  for (const id of ['enable', 'accept', 'daily']) await host.get('input#' + id).setValue(true)
  await host.get('form').trigger('submit')
  expect(host.findAll('[role=alert]')).toHaveLength(0)
  expect(Object.fromEntries(form.emitted('submit')?.[0][0] as FormData)).toEqual({
    enabled: 'on', terms: 'yes', period: '1',
  })
})

it('opts in to native constraints while retaining the default field validation mode', async () => {
  const form = mount(MyForm, { slots: { default: '<input required name="name">' } })
  expect(form.attributes('novalidate')).toBeDefined()
  await form.setProps({ nativeValidation: true })
  expect(form.attributes('novalidate')).toBeUndefined()
  await form.trigger('submit')
  expect(form.emitted('submit')).toBeUndefined()
  await form.get('input').setValue('example')
  await form.trigger('submit')
  expect(form.emitted('submit')).toHaveLength(1)
})
