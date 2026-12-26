import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import MyConfirmDialog from '../components/MyConfirmDialog.vue'
import MyDrawer from '../components/MyDrawer.vue'
import MyFormField from '../components/MyFormField.vue'
import MyRadioGroup from '../components/MyRadioGroup.vue'
import { useConfirm } from '../composables/useConfirm'

describe('@mingyue-ui/vue P1 components', () => {
  afterEach(() => {
    document.body.innerHTML = ''
    useConfirm().resolve(false)
  })

  it('MyDrawer teleports dialog panel with side alignment and closes on Escape', async () => {
    const wrapper = mount(MyDrawer, {
      props: { open: true, title: '检查器', side: 'left', width: '360px' },
      slots: {
        default: '<p>Drawer Body</p>',
        footer: '<button type="button">Done</button>',
      },
    })

    const backdrop = document.body.querySelector('.my-modal-backdrop') as HTMLElement
    expect(backdrop).not.toBeNull()
    expect(backdrop.style.justifyContent).toBe('flex-start')
    expect(document.body.querySelector('.my-drawer')?.textContent).toContain('Drawer Body')

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    expect(wrapper.emitted('update:open')?.[0]).toEqual([false])
    wrapper.unmount()
  })

  it('MyFormField renders label, required marker, and prioritizes error over hint', () => {
    const wrapper = mount(MyFormField, {
      props: {
        label: '服务名称',
        required: true,
        hint: '请输入英文标识',
        error: '名称不能为空',
      },
      slots: {
        default: '<input class="my-input" />',
      },
    })

    expect(wrapper.find('.my-field-label').text()).toContain('服务名称')
    expect(wrapper.find('.my-field-required').exists()).toBe(true)
    expect(wrapper.find('.my-field-error').text()).toBe('名称不能为空')
    expect(wrapper.find('.my-field-hint').exists()).toBe(false)
  })

  it('MyRadioGroup renders options, checks active value, and emits change', async () => {
    const options = [
      { value: 'dev', label: '开发', description: '本地调试' },
      { value: 'prod', label: '生产', description: '线上运行' },
    ]
    const wrapper = mount(MyRadioGroup, {
      props: { modelValue: 'dev', options, direction: 'column' },
    })

    expect(wrapper.find('.my-radio-group').attributes('data-direction')).toBe('column')
    const inputs = wrapper.findAll('input[type="radio"]')
    expect((inputs[0]!.element as HTMLInputElement).checked).toBe(true)

    await inputs[1]!.trigger('change')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['prod'])
  })

  it('MyConfirmDialog supports both imperative useConfirm() and controlled v-model:open', async () => {
    const host = mount(MyConfirmDialog)
    const confirmApi = useConfirm()

    const pendingTrue = confirmApi.danger('删除文件', '操作不可恢复', '确认删除')
    await nextTick()
    expect(document.body.textContent).toContain('删除文件')
    const buttons = document.body.querySelectorAll('button')
    const dangerBtn = Array.from(buttons).find((b) => b.textContent?.includes('确认删除')) as HTMLButtonElement
    dangerBtn.click()
    expect(await pendingTrue).toBe(true)

    const pendingFalse = confirmApi.ask({ title: '确认重启' })
    await nextTick()
    const cancelBtn = Array.from(document.body.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('取消'),
    ) as HTMLButtonElement
    cancelBtn.click()
    expect(await pendingFalse).toBe(false)
    host.unmount()

    const controlled = mount(MyConfirmDialog, {
      props: { open: true, title: '声明式确认', confirmText: '确定' },
    })
    const okBtn = Array.from(document.body.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('确定'),
    ) as HTMLButtonElement
    okBtn.click()
    expect(controlled.emitted('confirm')?.length).toBe(1)
    controlled.unmount()
  })
})
