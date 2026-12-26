# MingYue UI

> Zero-framework **Liquid Glass** core CSS & optical refraction engine, with planned thin **Vue 3** / **React** wrappers and an **AI-native** spec & checker toolkit.

Extracted and generalized from [MingYue v3](https://github.com/KOPElan/mingyue).

## Architecture

| Package | Status | Purpose |
| --- | --- | --- |
| [`@mingyue-ui/core`](packages/core) | **v0.2.0 (Phase 1)** | Zero-framework CSS primitives (`my-*`), dark/light design tokens, 8 accent palettes, 5 wallpaper presets, Chromium SVG lens refraction engine (`attachLiquidGlass`, `observeLiquidGlass`), and pure-HTML global bundle |
| [`@mingyue-ui/vue`](packages/vue) | **v0.2.0 (Phase 2B)** | 31 Vue 3 thin wrapper components (`MyDock`, `MyWindowModal`, `MyAppShell`, `MyHeaderPortal`, `MyCommandPalette`, `MyPathInput`, `MyAmbientBackground`, `MySparkline`, `MySquircleIcon`, `MySidebar`, forms & Teleport overlays), `v-my-glass`, `useToast()`, `useAppHeader()` |
| [`@mingyue-ui/ai`](packages/ai) | **v0.1.0 (Phase 3)** | `llms.txt`, `manifest.json` (31 components), drop-in Agent `SKILL.md`, isomorphic static checker (`checkSource`), and `mingyue-ui` CLI |
| [`@mingyue-ui/docs`](apps/docs) | **v0.2.0** | Official documentation & component showcase site using `lucide-vue-next` icons, concept-based navigation, typography/height token guides, and AI checker |
| [`@mingyue-ui/playground`](apps/playground) | **v0.2.0** | Interactive Vue 3 Playground preview (`/playground/`) |
| [`apps/demo-html`](apps/demo-html) | **v0.2.0** | Zero-framework Pure HTML Demo preview (`/html/`) |
| `@mingyue-ui/react` | Roadmap (Future) | Future React 18/19 thin wrapper components (`useLiquidGlass` hook & `createPortal` overlays) — deferred while polishing Core & Vue assets from MingYue |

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

## AI-Native Toolkit (`@mingyue-ui/ai`)

```bash
# Install Agent Skill rules into your repo (targets: agents | claude | cursor)
npx @mingyue-ui/ai init --target agents

# Verify CSS / Vue / HTML / JSX files against Chromium glass & blur rules
npx @mingyue-ui/ai check src/

# Print LLM quick reference or machine-readable manifest
npx @mingyue-ui/ai llms
npx @mingyue-ui/ai llms --manifest
```

## Local Development

```bash
npm install
npm run typecheck
npm test
npm run build
npm run dev:docs       # Preview apps/docs at http://localhost:5179
npm run dev:playground # Preview apps/playground at http://localhost:5180
npm run build:docs     # Build combined site: Docs (/), Vue Playground (/playground/), Pure HTML (/html/), llms.txt & manifest.json
npm run dev:demo       # Preview apps/demo-html at http://localhost:5178
```

## License

MIT © KOPElan
