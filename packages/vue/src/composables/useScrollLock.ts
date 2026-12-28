import { watch, type Ref } from 'vue'

let locks = 0
let previous = ''
let priority = ''

/** Keep the document locked until the last active overlay leaves. */
export function useScrollLock(active: Ref<boolean>) {
  watch(active, (enabled, _, cleanup) => {
    if (!enabled || typeof document === 'undefined') return
    const style = document.documentElement.style
    if (locks++ === 0) {
      previous = style.overflow
      priority = style.getPropertyPriority('overflow')
      style.setProperty('overflow', 'hidden', 'important')
    }
    cleanup(() => {
      if (--locks === 0) style.setProperty('overflow', previous, priority)
    })
  }, { immediate: true, flush: 'sync' })
}
