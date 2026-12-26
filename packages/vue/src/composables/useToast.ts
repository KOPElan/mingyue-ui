import { reactive } from 'vue'

export type MyToastTone = 'info' | 'success' | 'warning' | 'danger'

export interface MyToastItem {
  id: number
  message: string
  tone: MyToastTone
  duration: number
}

const state = reactive<{ items: MyToastItem[] }>({
  items: [],
})

let nextId = 1
const timers = new Map<number, ReturnType<typeof setTimeout>>()

function remove(id: number) {
  const timer = timers.get(id)
  if (timer) {
    clearTimeout(timer)
    timers.delete(id)
  }
  const idx = state.items.findIndex((i) => i.id === id)
  if (idx !== -1) state.items.splice(idx, 1)
}

function clear() {
  timers.forEach((timer) => clearTimeout(timer))
  timers.clear()
  state.items.splice(0, state.items.length)
}

function push(message: string, tone: MyToastTone = 'info', duration = 2800): number {
  const id = nextId++
  state.items.push({ id, message, tone, duration })
  if (duration > 0) {
    const timer = setTimeout(() => remove(id), duration)
    timers.set(id, timer)
  }
  return id
}

export function useToast() {
  return {
    items: state.items,
    push,
    info: (message: string, duration?: number) => push(message, 'info', duration),
    success: (message: string, duration?: number) => push(message, 'success', duration),
    warning: (message: string, duration?: number) => push(message, 'warning', duration),
    error: (message: string, duration?: number) => push(message, 'danger', duration),
    remove,
    clear,
  }
}
