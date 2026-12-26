import type { Directive } from 'vue'
import { attachLiquidGlass, refreshAllLiquidGlass } from '@mingyue-ui/core'

const detachMap = new WeakMap<HTMLElement, () => void>()

export const vMyGlass: Directive<HTMLElement, boolean | undefined> = {
  mounted(el, binding) {
    if (binding.value === false) return
    detachMap.set(el, attachLiquidGlass(el))
  },
  updated(el, binding) {
    const existing = detachMap.get(el)
    if (binding.value === false) {
      if (existing) {
        existing()
        detachMap.delete(el)
      }
      return
    }
    if (!existing) {
      detachMap.set(el, attachLiquidGlass(el))
    } else {
      refreshAllLiquidGlass()
    }
  },
  unmounted(el) {
    const detach = detachMap.get(el)
    if (detach) {
      detach()
      detachMap.delete(el)
    }
  },
}
