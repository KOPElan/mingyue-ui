import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, ref } from 'vue'
import MyCheckbox from '../components/MyCheckbox.vue'
import MyInput from '../components/MyInput.vue'
import MyPathInput from '../components/MyPathInput.vue'
import MySearchInput from '../components/MySearchInput.vue'
import MySelect from '../components/MySelect.vue'
import MySwitch from '../components/MySwitch.vue'
import MyTextarea from '../components/MyTextarea.vue'

describe('native form behavior', () => {
  it('commits Chinese composition once, including after an unrelated re-render', async () => {
    const host = mount({
      components: { MyInput, MyTextarea, MyPathInput, MySearchInput },
      template: '<div><MyInput model-value="" /><MyTextarea model-value="" /><MyPathInput model-value="" size="sm" /><MySearchInput model-value="" /></div>',
    })
    for (const component of [MyInput, MyTextarea, MyPathInput, MySearchInput]) {
      const field = host.getComponent(component)
      const input = field.get('input,textarea')
      await input.trigger('compositionstart')
      const native = input.element as HTMLInputElement
      native.value = 'ming'
      await input.trigger('input')
      expect(field.emitted('update:modelValue')).toBeUndefined()
      host.vm.$forceUpdate()
      await host.vm.$nextTick()
      expect(native.value).toBe('ming')
      native.value = '明'
      await input.trigger('compositionend')
      expect(field.emitted('update:modelValue')).toEqual([['明']])
    }
    expect(host.getComponent(MyPathInput).get('input').attributes('data-size')).toBe('sm')
    host.unmount()
  })

  it('honors v-model.number without turning an empty input into zero', async () => {
    const host = mount(defineComponent({
      components: { MyInput },
      setup: () => ({ count: ref<number | string>(1), code: ref('') }),
      template: '<MyInput v-model.number="count" type="number" /><MyInput v-model="code" />',
    }))
    const [count, code] = host.findAll('input')
    await count.setValue('0')
    expect(host.vm.count).toBe(0)
    await count.setValue('')
    expect(host.vm.count).toBe('')
    await code.setValue('001')
    expect(host.vm.code).toBe('001')
  })

  it('preserves numeric values in arrays and slotted options', async () => {
    const field = mount(MySelect, {
      props: { modelValue: 'auto', options: [{ label: 'Auto', value: 'auto' }, { label: 'Off', value: 0 }] },
      slots: { default: '<option :value="42">42</option>' },
    })
    await field.get('select').setValue('0')
    await field.get('select').setValue('42')
    expect(field.emitted('update:modelValue')).toEqual([[0], [42]])
  })

  it('names the native controls without duplicating the visible caption', () => {
    for (const component of [MySwitch, MyCheckbox]) {
      const field = mount(component, { props: { modelValue: true }, attrs: { 'aria-label': 'Dock', 'aria-labelledby': 'title' } })
      expect(field.get('input').attributes('aria-label')).toBe('Dock')
      expect(field.get('input').attributes('aria-labelledby')).toBe('title')
      expect(field.attributes('aria-label')).toBeUndefined()
    }
  })
})
