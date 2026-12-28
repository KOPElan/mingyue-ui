import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { describe, expect, it } from 'vitest'
import MyAppShell from '../components/MyAppShell.vue'
import MyHeaderPortal from '../components/MyHeaderPortal.vue'
import MyNavbar from '../components/MyNavbar.vue'
import MyProgress from '../components/MyProgress.vue'
import MyPagination from '../components/MyPagination.vue'

describe('MingYue layout and feedback', () => {
  it('makes split wrapping opt-in and accepts a direct portal target', async () => {
    const nav = mount(MyNavbar, { props: { variant: 'split' } })
    expect(nav.get('.my-navbar-split').attributes('data-wrap-center')).toBeUndefined()
    await nav.setProps({ wrapCenter: true, centerId: 'search' })
    expect(nav.get('.my-navbar-split').attributes('data-wrap-center')).toBe('true')
    expect(nav.get('#search').classes()).toContain('my-navbar-center')
    nav.unmount()
  })

  it('keeps the shell target empty until a center portal is mounted', async () => {
    const shell = mount(MyAppShell, { attachTo: document.body, props: { wrapCenter: true } })
    const center = shell.get('.my-navbar-center').element
    expect(center.childElementCount).toBe(0)
    const portal = mount(MyHeaderPortal, { props: { position: 'center' }, slots: { default: '<input />' } })
    await nextTick()
    expect(center.querySelector('input')).not.toBeNull()
    portal.unmount()
    expect(center.childElementCount).toBe(0)
    shell.unmount()
  })

  it('localizes the total, controls and accessible names while keeping page boundaries', async () => {
    const pager = mount(MyPagination, {
      props: { page: 2, total: 30, pageSize: 15, prevLabel: 'Previous', nextLabel: 'Next', ariaLabel: 'Results' },
      slots: { total: '<template #total="{ total }">{{ total }} results</template>', prev: 'Back', next: 'Forward' },
    })
    expect(pager.attributes('aria-label')).toBe('Results')
    expect(pager.text()).toContain('30 results')
    expect(pager.get('[aria-label=Next]').attributes('disabled')).toBeDefined()
    expect(pager.get('[aria-label=Previous]').text()).toBe('Back')
    await pager.get('[aria-label=Previous]').trigger('click')
    expect(pager.emitted('update:page')).toEqual([[1]])
  })

  it('customizes the track and fill and keeps the ARIA value in sync with the visible range', async () => {
    const bar = mount(MyProgress, { props: { value: 25, max: 20, height: '4px', fill: 'red' } })
    expect(bar.attributes('style')).toContain('height: 4px')
    expect(bar.attributes('aria-valuenow')).toBe('20')
    expect(bar.get('.my-progress-bar').attributes('style')).toContain('background: red')
    expect(bar.get('.my-progress-bar').attributes('style')).toContain('width: 100%')
    await bar.setProps({ max: 0 })
    expect(bar.attributes('aria-valuenow')).toBe('0')
    expect(bar.get('.my-progress-bar').attributes('style')).toContain('width: 0%')
  })
})
