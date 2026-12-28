import { computed, onMounted, onScopeDispose, ref } from 'vue'

export const breakpoints = { sm: '40rem', md: '48rem', lg: '64rem', xl: '80rem' } as const
export type Breakpoint = keyof typeof breakpoints

/** True below the breakpoint (exclusive). SSR renders the wide layout. */
export function useBreakpoint(below: Breakpoint) {
  const narrow = ref(false)
  let query: MediaQueryList | undefined
  function sync() { narrow.value = query?.matches ?? false }
  onMounted(() => {
    query = window.matchMedia?.(`(width < ${breakpoints[below]})`)
    sync()
    query?.addEventListener('change', sync)
  })
  onScopeDispose(() => query?.removeEventListener('change', sync))
  return computed(() => narrow.value)
}
