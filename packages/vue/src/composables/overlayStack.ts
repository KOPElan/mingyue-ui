// A teleported menu can open a dialog before the menu itself unmounts.
const stack: HTMLElement[] = []

export function registerOverlay(panel: HTMLElement) {
  stack.push(panel)
  return {
    isTop: () => stack.at(-1) === panel,
    remove() {
      const index = stack.indexOf(panel)
      if (index >= 0) stack.splice(index, 1)
    },
  }
}
