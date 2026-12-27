import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, nextTick, ref } from 'vue'
import MyAmbientBackground from '../components/MyAmbientBackground.vue'
import MyCommandPalette from '../components/MyCommandPalette.vue'
import MyDock from '../components/MyDock.vue'
import MyHeaderPortal from '../components/MyHeaderPortal.vue'
import MyPathInput from '../components/MyPathInput.vue'
import MySparkline from '../components/MySparkline.vue'
import MySquircleIcon from '../components/MySquircleIcon.vue'
import MyWindowModal from '../components/MyWindowModal.vue'
import { useAppHeader } from '../composables/useAppHeader'

describe('@mingyue-ui/vue Phase 2B components', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('MySparkline renders primary and secondary paths with grid option', () => {
    const wrapper = mount(MySparkline, {
      props: {
        values: [10, 40, 20, 60],
        secondary: [5, 25, 15, 35],
        height: 48,
        showGrid: true,
      },
    })
    expect(wrapper.attributes('style')).toContain('height: 48px')
    expect(wrapper.find('line').exists()).toBe(true)
    expect(wrapper.findAll('path').length).toBe(4)
  })

  it('MySquircleIcon toggles between tile surface and bare icon tone', () => {
    const tile = mount(MySquircleIcon, { props: { surface: 'violet', size: 'lg' } })
    expect(tile.find('.my-icon-tile').attributes('data-surface')).toBe('violet')
    expect(tile.find('.my-icon-tile').attributes('style')).toContain('width: 52px')

    const bare = mount(MySquircleIcon, { props: { bare: true, tone: 'amber' } })
    expect(bare.find('.my-bare-icon').attributes('data-tone')).toBe('amber')
  })

  it('MyAmbientBackground handles image wallpaper and preset themes', () => {
    const img = mount(MyAmbientBackground, {
      props: { theme: 'light', wallpaper: '/bg.jpg', blur: 8, dim: 40 },
    })
    expect(img.find('.my-ambient-layer').attributes('style')).toContain('/bg.jpg')
    expect(img.find('.my-ambient-layer').attributes('style')).toContain('blur(8px)')

    const preset = mount(MyAmbientBackground, {
      props: { theme: 'dark', wallpaper: 'preset:aurora', orbs: true },
    })
    expect(preset.html()).toContain('radial-gradient')
    expect(preset.findAll('.my-refraction-orb').length).toBe(3)
  })

  it('MyPathInput fetches suggestions and completes directories with trailing slash', async () => {
    const fetchSuggestions = vi.fn().mockResolvedValue([
      { label: '/srv/apps', path: '/srv/apps', isDir: true, hint: 'dir' },
      { label: '/srv/readme.md', path: '/srv/readme.md', isDir: false },
    ])
    const wrapper = mount(MyPathInput, {
      props: { modelValue: '/srv', fetchSuggestions, required: true, inputClass: 'custom-path' },
    })
    expect(wrapper.find('input').attributes('required')).toBeDefined()
    expect(wrapper.find('input').classes()).toContain('custom-path')
    await wrapper.find('input').trigger('focus')
    await nextTick()
    await nextTick()
    expect(fetchSuggestions).toHaveBeenCalledWith('/srv')
    expect(document.body.querySelectorAll('[role="option"]').length).toBe(2)

    await wrapper.find('input').trigger('keydown', { key: 'Enter', isComposing: true })
    expect(wrapper.emitted('select')).toBeUndefined()
    await wrapper.find('input').trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['/srv/apps/'])
    wrapper.unmount()
  })

  it('MyCommandPalette opens via Ctrl+K, filters items, and selects with Enter', async () => {
    const items = [
      { id: 'files', title: 'Files Manager', subtitle: 'Browse folders' },
      { id: 'docker', title: 'Docker', subtitle: 'Containers' },
    ]
    const wrapper = mount(MyCommandPalette, {
      props: { open: false, items },
    })
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }))
    expect(wrapper.emitted('update:open')?.[0]).toEqual([true])

    await wrapper.setProps({ open: true })
    const input = document.body.querySelector('input') as HTMLInputElement
    input.value = 'dock'
    input.dispatchEvent(new Event('input'))
    await nextTick()

    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', isComposing: true }))
    expect(wrapper.emitted('select')).toBeUndefined()
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }))
    expect(wrapper.emitted('select')?.[0]).toEqual([items[1]])
    wrapper.unmount()
  })

  it('MyWindowModal supports MyHeaderPortal center slot and useAppHeader refresh', async () => {
    const onRefresh = vi.fn()
    const Child = defineComponent({
      components: { MyHeaderPortal },
      setup() {
        useAppHeader({ refresh: { handler: onRefresh, title: 'Reload demo' } })
        return {}
      },
      template: `<MyHeaderPortal position="center"><span class="portal-search">CenterSearch</span></MyHeaderPortal>`,
    })

    const Host = defineComponent({
      components: { MyWindowModal, Child },
      setup() {
        const open = ref(true)
        const maximized = ref(false)
        return { open, maximized }
      },
      template: `<MyWindowModal v-model:open="open" v-model:maximized="maximized" title="Files"><Child /></MyWindowModal>`,
    })

    const wrapper = mount(Host)
    await nextTick()
    await nextTick()

    expect(document.body.querySelector('#my-app-header-center-modal .portal-search')?.textContent).toBe('CenterSearch')
    const refreshBtn = document.body.querySelector('button[aria-label="Reload demo"]') as HTMLButtonElement
    expect(refreshBtn).not.toBeNull()
    refreshBtn.click()
    expect(onRefresh).toHaveBeenCalledTimes(1)

    const maxBtn = document.body.querySelector('button[aria-label="Maximize"]') as HTMLButtonElement
    maxBtn.click()
    await nextTick()
    expect(wrapper.vm.maximized).toBe(true)

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await nextTick()
    expect(wrapper.vm.open).toBe(false)
    wrapper.unmount()
  })

  it('MyDock handles overflow menu and autoHide reveal bar', async () => {
    const items = [
      { id: '1', title: 'Home', util: true, active: true },
      { id: '2', title: 'Files' },
      { id: '3', title: 'Docker' },
      { id: '4', title: 'Agents' },
    ]
    const wrapper = mount(MyDock, {
      props: { items, maxVisible: 2, autoHide: true },
    })
    expect(wrapper.find('.my-dock-reveal-bar').exists()).toBe(true)
    await wrapper.find('button[aria-label="Expand Dock"]').trigger('click')
    expect(wrapper.findAll('.my-dock-item').length).toBe(3) // 2 visible + More button

    await wrapper.find('button[aria-label="More apps"]').trigger('click')
    await nextTick()
    const overflowItems = document.body.querySelectorAll('.my-menu-item')
    expect(overflowItems.length).toBe(2)
    ;(overflowItems[0] as HTMLButtonElement).click()
    expect(wrapper.emitted('select')?.[0]).toEqual([items[2]])
    wrapper.unmount()
  })
})
