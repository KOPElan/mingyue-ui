import { computed, onMounted, ref, toValue, watch, type MaybeRefOrGetter } from 'vue'

export const breakpoints = { sm: '40rem', md: '48rem', lg: '64rem', xl: '80rem' } as const
export type Breakpoint = keyof typeof breakpoints

/** True below the breakpoint (exclusive). SSR renders the wide layout. */
export function useBreakpoint(below: MaybeRefOrGetter<Breakpoint>) {
  const narrow = ref(false)
  onMounted(() => {
    watch(() => toValue(below), (size, _, onCleanup) => {
      const query = window.matchMedia?.(`(width < ${breakpoints[size]})`)
      function sync() { narrow.value = query?.matches ?? false }
      sync()
      query?.addEventListener('change', sync)
      onCleanup(() => query?.removeEventListener('change', sync))
    }, { immediate: true })
  })
  return computed(() => narrow.value)
}
