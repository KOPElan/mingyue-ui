import { ref } from 'vue'

export type DocCodeMode = 'vue' | 'html'

const STORAGE_KEY = 'my-docs-code-mode'

function readInitialMode(): DocCodeMode {
  if (typeof window === 'undefined') return 'vue'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved === 'html' ? 'html' : 'vue'
  } catch {
    return 'vue'
  }
}

const codeMode = ref<DocCodeMode>(readInitialMode())

function setCodeMode(next: DocCodeMode) {
  codeMode.value = next
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }
}

export function useDocMode() {
  return {
    codeMode,
    setCodeMode,
  }
}
