# MingYue UI

> Zero-framework **Liquid Glass** core CSS & optical refraction engine, with planned thin **Vue 3** / **React** wrappers and an **AI-native** spec & checker toolkit.

Extracted and generalized from [MingYue v3](https://github.com/KOPElan/mingyue).

## Architecture

| Package | Status | Purpose |
| --- | --- | --- |
| [`@mingyue-ui/core`](packages/core) | **v0.2.0 (Phase 1)** | Zero-framework CSS primitives (`my-*`), dark/light design tokens, 8 accent palettes, 5 wallpaper presets, Chromium SVG lens refraction engine (`attachLiquidGlass`, `observeLiquidGlass`), and pure-HTML global bundle |
| [`@mingyue-ui/vue`](packages/vue) | **v0.2.0 (Phase 2B)** | 31 Vue 3 thin wrapper components (`MyDock`, `MyWindowModal`, `MyAppShell`, `MyHeaderPortal`, `MyCommandPalette`, `MyPathInput`, `MyAmbientBackground`, `MySparkline`, `MySquircleIcon`, `MySidebar`, forms & Teleport overlays), `v-my-glass`, `useToast()`, `useAppHeader()` |
| [`@mingyue-ui/ai`](packages/ai) | Planned (Phase 3) | AI-friendly `llms.txt`, `manifest.json`, `SKILL.md` rules, and static checker CLI |
| [`@mingyue-ui/react`](packages/react) | Planned (Phase 4) | React 18/19 thin wrapper components, `useLiquidGlass` hook, and `createPortal` overlays |

## Phase 1 Quick Start (Pure HTML — Zero Frameworks, Zero Tailwind)

```html
<link rel="stylesheet" href="@mingyue-ui/core/css" />
<script src="@mingyue-ui/core/global"></script>
<script>
  const ui = MingYueUI.initMingYueUI({ defaultMode: 'dark', defaultAccent: 'blue' })
</script>

<div class="my-glass my-pill" data-my-glass>
  <button class="my-btn" data-variant="primary" data-size="sm">Primary</button>
  <button class="my-btn" data-variant="ghost" data-size="sm">Ghost</button>
</div>
```

## 4-Layer Optical Surface Rules

To prevent Chromium compositor bugs where nested `backdrop-filter` silently disables glass blur:

1. **Layer 1 (`.my-glass`)**: Floating pills, Dock, popovers, and modal dialogs — real `backdrop-filter` + SVG refraction via `[data-my-glass]`.
2. **Layer 2 (`.my-capsule`)**: In-canvas button groups & segmented capsules — pure CSS crystal sheen with **zero `backdrop-filter`**, safe inside scroll containers.
3. **Layer 3 (`.my-panel` / `.my-subpanel`)**: Calm translucent workspace surfaces. Keep `.my-window-glass-bg` as a sibling behind window contents.
4. **Layer 4 (`.my-modal-backdrop`)**: Pure semi-transparent scrim — **never** add `backdrop-filter` on the backdrop itself so child `.my-glass` dialogs retain full blur.

Always declare `-webkit-backdrop-filter` **before** `backdrop-filter` in custom CSS.

## Local Development

```bash
npm install
npm run typecheck
npm test
npm run build
npm run dev:demo   # Preview apps/demo-html at http://localhost:5178
```

## License

MIT © KOPElan
