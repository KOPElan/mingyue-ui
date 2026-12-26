import './styles/index.css'
import { ensureLiquidDefsRoot, observeLiquidGlass } from './liquidGlass'
import { initTheme, type InitThemeOptions } from './theme'

export * from './liquidGlass'
export * from './theme'

export interface InitMingYueUIOptions extends InitThemeOptions {
  /** Selector for automatic Liquid Glass attachment. Defaults to `[data-my-glass], [data-liquid-glass]`. */
  selector?: string
  /** Root node observed for Liquid Glass elements. Defaults to `document`. */
  root?: ParentNode
}

/**
 * Convenience bootstrap for vanilla HTML and non-framework apps.
 * Initializes theme tokens, mounts the hidden SVG refraction `<defs>`, and
 * observes `[data-my-glass]` elements via `MutationObserver`.
 */
export function initMingYueUI(options?: InitMingYueUIOptions) {
  const theme = initTheme(options)
  ensureLiquidDefsRoot()
  const stopObserving = observeLiquidGlass(options?.root, options?.selector)
  return {
    theme,
    destroy: stopObserving,
  }
}
