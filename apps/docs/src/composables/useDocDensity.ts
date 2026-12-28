import { computed, onBeforeUnmount, ref, type Ref } from 'vue'
import type { MyDensity } from '@mingyue-ui/vue'

const key = 'my-docs-density'

function isDensity(value: unknown): value is MyDensity {
  return value === 'compact' || value === 'default' || value === 'comfortable'
}

export function useDocDensity(narrow: Readonly<Ref<boolean>>) {
  const density = ref<MyDensity>('compact')
  try {
    const saved = localStorage.getItem(key)
    if (isDensity(saved)) density.value = saved
  } catch { /* Storage can be unavailable in private browsing. */ }

  const fine = typeof window !== 'undefined' && window.matchMedia?.('(pointer: fine)')
  const precise = ref(!!fine && fine.matches)
  function syncPointer(event: MediaQueryListEvent) { precise.value = event.matches }
  if (fine) {
    fine.addEventListener('change', syncPointer)
    onBeforeUnmount(() => fine.removeEventListener('change', syncPointer))
  }

  // Keep the user's preference when moving between a touchscreen and a desktop.
  const layoutDensity = computed(() =>
    density.value === 'compact' && (narrow.value || !precise.value) ? 'default' : density.value,
  )
  function setDensity(value: string) {
    if (!isDensity(value)) return
    density.value = value
    try { localStorage.setItem(key, value) } catch { /* Keep the session preference. */ }
  }
  return { density, layoutDensity, setDensity }
}
