# @mingyue-ui/core

Zero-framework **Liquid Glass** CSS primitives (`my-*`), dark/light design tokens, unified control height scale (`26 / 32 / 36 / 42px`), theme/accent helpers, and Chromium SVG lens refraction engine.

Part of [MingYue UI](https://github.com/KOPElan/mingyue-ui) — extracted from [MingYue v3](https://github.com/KOPElan/mingyue).

## Install

```bash
npm install @mingyue-ui/core
```

## Usage

### ES Module / Bundler

```ts
import '@mingyue-ui/core/css'
import { initMingYueUI } from '@mingyue-ui/core'

initMingYueUI({ defaultMode: 'dark', defaultAccent: 'blue' })
```

### Pure HTML (Zero Build)

```html
<link rel="stylesheet" href="node_modules/@mingyue-ui/core/dist/mingyue-ui.css" />
<script src="node_modules/@mingyue-ui/core/dist/index.global.js"></script>
<script>
  MingYueUI.initMingYueUI({ defaultMode: 'dark', defaultAccent: 'blue' })
</script>
```

## 4-Layer Optical Surface Rules

1. **Layer 1 (`.my-glass`)**: Floating pills, Dock, popovers, dialogs — real `backdrop-filter` + SVG refraction via `[data-my-glass]`.
2. **Layer 2 (`.my-capsule`)**: In-canvas button groups & segmented capsules — pure CSS sheen with **zero `backdrop-filter`**.
3. **Layer 3 (`.my-panel` / `.my-subpanel` / `.my-card`)**: Calm translucent workspace surfaces. Keep `.my-window-glass-bg` as a sibling behind window contents.
4. **Layer 4 (`.my-modal-backdrop` / `.my-sidebar-backdrop`)**: Pure semi-transparent scrim — **never** add `backdrop-filter` on the backdrop itself.

Always declare `-webkit-backdrop-filter` **before** `backdrop-filter` in custom CSS.

## License

MIT © KOPElan
