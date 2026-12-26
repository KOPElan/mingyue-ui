import { reactive } from 'vue'

export type MyConfirmTone = 'primary' | 'danger'

export interface MyConfirmOptions {
  title: string
  message?: string
  confirmText?: string
  cancelText?: string
  tone?: MyConfirmTone
  width?: string
}

const confirmState = reactive({
  open: false,
  title: '',
  message: '',
  confirmText: '确认',
  cancelText: '取消',
  tone: 'primary' as MyConfirmTone,
  width: '420px',
})

let pendingResolver: ((confirmed: boolean) => void) | null = null

function resolveConfirm(value: boolean) {
  confirmState.open = false
  if (pendingResolver) {
    const done = pendingResolver
    pendingResolver = null
    done(value)
  }
}

function ask(options: MyConfirmOptions): Promise<boolean> {
  if (pendingResolver) {
    const prev = pendingResolver
    pendingResolver = null
    prev(false)
  }
  confirmState.title = options.title
  confirmState.message = options.message ?? ''
  confirmState.confirmText = options.confirmText ?? (options.tone === 'danger' ? '确认删除' : '确认')
  confirmState.cancelText = options.cancelText ?? '取消'
  confirmState.tone = options.tone ?? 'primary'
  confirmState.width = options.width ?? '420px'
  confirmState.open = true

  return new Promise<boolean>((resolve) => {
    pendingResolver = resolve
  })
}

export function useConfirm() {
  return {
    state: confirmState,
    ask,
    danger: (title: string, message = '', confirmText = '确认删除') =>
      ask({ title, message, confirmText, tone: 'danger' }),
    resolve: resolveConfirm,
  }
}
