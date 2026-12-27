import { watch, type Ref } from 'vue'

const stack: HTMLElement[] = []
const focusable = 'button, a[href], input:not([type="hidden"]), select, textarea, [tabindex], [contenteditable="true"]'

function controls(dialog: HTMLElement) {
  return Array.from(dialog.querySelectorAll<HTMLElement>(focusable)).filter((el) =>
    el.tabIndex >= 0 && !el.matches(':disabled') && !el.closest('[hidden], [inert]') &&
    getComputedStyle(el).display !== 'none' && getComputedStyle(el).visibility !== 'hidden',
  )
}

// Track the actual teleported nodes. A closed or unmounted host must release its shortcuts.
export function useModalFocus(dialog: Ref<HTMLElement | null>, onEscape: () => void) {
  watch(dialog, (element, _, onCleanup) => {
    if (!element) return
    const panel = element
    const previous = document.activeElement
    stack.push(panel)
    const isTop = () => stack.at(-1) === panel

    function onKeydown(event: KeyboardEvent) {
      if (!isTop()) return
      // Keep global app shortcuts (for example Ctrl+K) out of a focused form.
      event.stopPropagation()
      if (event.defaultPrevented) return
      if (event.key === 'Escape') {
        if (!event.isComposing) {
          event.preventDefault()
          onEscape()
        }
      } else if (event.key === 'Tab') {
        const items = controls(panel)
        const first = items[0] ?? panel
        const last = items.at(-1) ?? panel
        const active = document.activeElement
        if (!items.includes(active as HTMLElement) || active === (event.shiftKey ? first : last)) {
          event.preventDefault()
          const target = event.shiftKey ? last : first
          target.focus()
        }
      }
    }

    // Clicking a message can move focus to body. Keep Escape scoped to the top dialog.
    function onOutsideKey(event: KeyboardEvent) {
      if (event.target === document.body || event.target === document || event.target === window) {
        onKeydown(event)
      }
    }

    panel.addEventListener('keydown', onKeydown)
    window.addEventListener('keydown', onOutsideKey, true)
    const items = controls(panel)
    const initial = items.find((el) => el.hasAttribute('data-my-autofocus') || el.hasAttribute('autofocus')) ?? items[0] ?? panel
    initial.focus({ preventScroll: true })

    onCleanup(() => {
      panel.removeEventListener('keydown', onKeydown)
      window.removeEventListener('keydown', onOutsideKey, true)
      const restore = isTop()
      stack.splice(stack.indexOf(panel), 1)
      if (restore && previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true })
    })
  }, { flush: 'sync' })

  // v-model writes the initial native value in its mounted hook, after the ref is set.
  watch(dialog, (panel) => {
    const input = document.activeElement
    if (panel?.contains(input) && input instanceof HTMLInputElement && input.hasAttribute('data-my-select')) {
      input.select()
    }
  }, { flush: 'post' })
}
