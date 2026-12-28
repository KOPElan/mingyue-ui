import { reactive } from 'vue'
import { useMingYueLocale, type MyMessages } from './locale'

export type MyConfirmTone = 'primary' | 'danger'

export interface MyConfirmOptions {
  title: string
  message?: string
  confirmText?: string
  cancelText?: string
  tone?: MyConfirmTone
  width?: string
}

export interface MyPromptOptions extends MyConfirmOptions {
  initial?: string
  placeholder?: string
}

const confirmState = reactive({
  requestId: 0,
  input: null as string | null,
  placeholder: '',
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
  confirmState.input = null
}

function begin(options: MyConfirmOptions, messages: MyMessages) {
  if (pendingResolver) {
    const prev = pendingResolver
    pendingResolver = null
    prev(false)
  }
  confirmState.requestId++
  confirmState.input = null
  confirmState.placeholder = ''
  confirmState.title = options.title
  confirmState.message = options.message ?? ''
  confirmState.confirmText = options.confirmText ?? (options.tone === 'danger' ? messages.confirmDelete : messages.confirm)
  confirmState.cancelText = options.cancelText ?? messages.cancel
  confirmState.tone = options.tone ?? 'primary'
  confirmState.width = options.width ?? '420px'
  confirmState.open = true
}

function ask(options: MyConfirmOptions, messages: MyMessages): Promise<boolean> {
  begin(options, messages)
  return new Promise<boolean>((resolve) => {
    pendingResolver = resolve
  })
}

function prompt(options: MyPromptOptions, messages: MyMessages): Promise<string | null> {
  begin(options, messages)
  confirmState.input = options.initial ?? ''
  confirmState.placeholder = options.placeholder ?? ''
  return new Promise((resolve) => {
    pendingResolver = (accepted) => resolve(accepted ? confirmState.input : null)
  })
}

export function useConfirm() {
  const { messages } = useMingYueLocale()
  return {
    state: confirmState,
    ask: (options: MyConfirmOptions) => ask(options, messages),
    prompt: (options: MyPromptOptions) => prompt(options, messages),
    danger: (title: string, message = '', confirmText = messages.confirmDelete) =>
      ask({ title, message, confirmText, tone: 'danger' }, messages),
    resolve: resolveConfirm,
  }
}
