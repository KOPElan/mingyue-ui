import {
  computed,
  inject,
  onBeforeUnmount,
  onMounted,
  reactive,
  ref,
  shallowRef,
  unref,
  type ComputedRef,
  type MaybeRef,
} from 'vue'

export type AppHeaderTarget = 'modal' | 'page'

export interface AppHeaderRefreshConfig {
  handler: () => unknown | Promise<unknown>
  title?: MaybeRef<string | undefined>
  loading?: MaybeRef<boolean | undefined>
  disabled?: MaybeRef<boolean | undefined>
}

interface RefreshSlotState {
  id: symbol
  config: AppHeaderRefreshConfig
}

const slotStates = {
  modal: shallowRef<RefreshSlotState | null>(null),
  page: shallowRef<RefreshSlotState | null>(null),
}

const slotSpinning = reactive<Record<AppHeaderTarget, boolean>>({
  modal: false,
  page: false,
})

const mountedTargets = reactive<Record<AppHeaderTarget, boolean>>({
  modal: false,
  page: false,
})

export function registerAppHeaderTarget(target: AppHeaderTarget) {
  onMounted(() => {
    mountedTargets[target] = true
  })
  onBeforeUnmount(() => {
    mountedTargets[target] = false
  })
}

export function isAppHeaderTargetMounted(target: AppHeaderTarget): boolean {
  return mountedTargets[target]
}

export function getAppHeaderTargetId(target: AppHeaderTarget): string {
  return target === 'modal' ? 'my-app-header-extra-modal' : 'my-app-header-extra-page'
}

export function getAppHeaderCenterTargetId(target: AppHeaderTarget): string {
  return target === 'modal' ? 'my-app-header-center-modal' : 'my-app-header-center-page'
}

export function useAppHeaderSlot(target: AppHeaderTarget) {
  const active = computed(() => slotStates[target].value?.config ?? null)
  const title = computed(() => unref(active.value?.title))
  const loading = computed(() => Boolean(slotSpinning[target] || unref(active.value?.loading)))
  const disabled = computed(() => Boolean(loading.value || unref(active.value?.disabled)))

  async function triggerRefresh() {
    const cfg = slotStates[target].value?.config
    if (!cfg || loading.value || unref(cfg.disabled)) return
    slotSpinning[target] = true
    try {
      await cfg.handler()
    } finally {
      slotSpinning[target] = false
    }
  }

  return {
    active,
    title,
    loading,
    disabled,
    triggerRefresh,
  }
}

export interface UseAppHeaderReturn {
  target: AppHeaderTarget
  isTargetMounted: ComputedRef<boolean>
  triggerRefresh: () => Promise<void>
  refreshing: ComputedRef<boolean>
}

export function useAppHeader(options: { refresh?: AppHeaderRefreshConfig }): UseAppHeaderReturn {
  const inModal = inject<boolean>('myInAppModal', false)
  const target: AppHeaderTarget = inModal ? 'modal' : 'page'
  const ownerId = Symbol('my-app-header-owner')
  const localSpinning = ref(false)

  if (options.refresh) {
    slotStates[target].value = { id: ownerId, config: options.refresh }
  }

  onBeforeUnmount(() => {
    if (slotStates[target].value?.id === ownerId) {
      slotStates[target].value = null
      slotSpinning[target] = false
    }
  })

  async function triggerRefresh() {
    const cfg = options.refresh
    if (!cfg || localSpinning.value || unref(cfg.disabled)) return
    localSpinning.value = true
    slotSpinning[target] = true
    try {
      await cfg.handler()
    } finally {
      localSpinning.value = false
      slotSpinning[target] = false
    }
  }

  return {
    target,
    isTargetMounted: computed(() => mountedTargets[target]),
    triggerRefresh,
    refreshing: computed(() => Boolean(localSpinning.value || slotSpinning[target])),
  }
}
