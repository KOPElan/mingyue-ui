<a href="https://mingyue.pidanlabs.com/ui/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="apps/brand/mingyue.svg">
    <img src="apps/brand/mingyue-light.svg" width="112" alt="MingYue">
  </picture>
</a>

# MingYue UI

[Documentation](https://mingyue.pidanlabs.com/ui/) · [MingYue](https://mingyue.pidanlabs.com/en/)

> Zero-framework **Liquid Glass** core CSS & optical refraction engine, **82 thin Vue 3 wrapper components**, and an **AI-native** spec & static checker toolkit.

Extracted from and powering the Liquid Glass frontend of [MingYue v3 (`KOPElan/mingyue`)](https://github.com/KOPElan/mingyue).

## Relationship with MingYue (明月)

- **Origin**: MingYue UI was precipitated directly from the real-world desktop, multi-window, dock, and workspace interfaces of **[MingYue (明月)](https://github.com/KOPElan/mingyue)** — a single-binary Linux server manager and personal cloud portal.
- **Two-Way Flow**: Core visual tokens, 4-layer optical glass surfaces, and reusable Vue 3 primitives live here under the MIT license, while MingYue v3 progressively adopts `@mingyue-ui/*` packages to unify UI polish and prevent Chromium `backdrop-filter` regressions.
- **Scope**: Core CSS (`@mingyue-ui/core`), Vue 3 (`@mingyue-ui/vue`), and AI guardrails (`@mingyue-ui/ai`) are actively maintained; React (`@mingyue-ui/react`) is planned on the future roadmap.

## Architecture

| Package / App | Status | Purpose |
| --- | --- | --- |
| [`@mingyue-ui/core`](packages/core) | **v0.3.3** | Zero-framework CSS primitives (`my-*`), dark/light design tokens, unified height scale (`26 / 32 / 36 / 42px`), 8 accent palettes, 5 wallpaper presets, Chromium SVG lens refraction engine (`attachLiquidGlass`, `observeLiquidGlass`), and pure-HTML global bundle |
| [`@mingyue-ui/vue`](packages/vue) | **v0.3.3** | **82 Vue 3 thin wrapper components** (`MyContainer`, `MyGrid`, `MyFlex`, `MyScrollArea`, `MyResponsiveNav`, `MyNavbar`, `MyNavList`, `MyCard`, `MyDock`, `MyWindowModal`, `MyAppShell`, `MyHeaderPortal`, `MyDataTable`, `MyImagePreview`, `MySuggestionList`, `MyDrawer`, `MyConfirmDialog`, `MyCommandPalette`, `MyNotificationBell`, `MyIconPicker`, `MyPathInput`, `MyChipGroup`, `MySegmented`, `MyCapsule`, `MyTooltip`, `MyBreadcrumb`, `MyPagination`, `MyAvatar`, `MyCodeBlock`, `MySparkline`, etc.), `v-my-glass`, `useToast()`, `useConfirm()`, `useAppHeader()` |
| [`@mingyue-ui/ai`](packages/ai) | **v0.3.3** | `llms.txt`, `manifest.json` (82 components), drop-in Agent `SKILL.md`, isomorphic static checker (`checkSource`), and `mingyue-ui` CLI |
| [`@mingyue-ui/docs`](apps/docs) | **v0.3.3** | 12 documentation sections built with Core CSS, MyPageLayout, MyNavList and MyPreview. Run `npm run check:docs` to check templates and types. Includes responsive design guidelines, interactive drawer and component previews, searchable CSS and API references |
| [`@mingyue-ui/playground`](apps/playground) | **v0.3.3** | Interactive Vue 3 Playground preview (`/playground/`) |
| [`apps/demo-html`](apps/demo-html) | **v0.3.3** | Zero-framework Pure HTML Demo preview (`/html/`) |
| `@mingyue-ui/react` | Roadmap | Future React 18/19 thin wrapper components (`useLiquidGlass` hook & `createPortal` overlays) |

## Quick Start

### Pure HTML (Zero Frameworks, Zero Tailwind)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@mingyue-ui/core@0.3.3/dist/mingyue-ui.css" />
<script src="https://cdn.jsdelivr.net/npm/@mingyue-ui/core@0.3.3/dist/index.global.js"></script>
<script>
  const ui = MingYueUI.initMingYueUI({ defaultMode: 'dark', defaultAccent: 'blue' })
</script>

<div class="my-glass my-pill" data-my-glass>
  <button class="my-btn" data-variant="primary" data-size="sm">Primary</button>
  <button class="my-btn" data-variant="ghost" data-size="sm">Ghost</button>
</div>
```

### Vue 3

```ts
import '@mingyue-ui/core/css'
import '@mingyue-ui/vue/css'
import { createApp } from 'vue'
import { MingYueUIPlugin, ensureLiquidDefsRoot } from '@mingyue-ui/vue'
import App from './App.vue'

ensureLiquidDefsRoot()
createApp(App).use(MingYueUIPlugin).mount('#app')
```

## 4-Layer Optical Surface Rules

To prevent Chromium compositor bugs where nested `backdrop-filter` silently disables glass blur:

1. **Layer 1 (`.my-glass`)**: Floating pills, Dock, popovers, and modal dialogs — real `backdrop-filter` + SVG refraction via `[data-my-glass]` / `v-my-glass`.
2. **Layer 2 (`.my-capsule`)**: In-canvas button groups & segmented capsules — pure CSS crystal sheen with **zero `backdrop-filter`**, safe inside scroll containers.
3. **Layer 3 (`.my-panel` / `.my-subpanel` / `.my-card`)**: Calm translucent workspace surfaces. Keep `.my-window-glass-bg` as a sibling behind window contents.
4. **Layer 4 (`.my-modal-backdrop` / `.my-sidebar-backdrop`)**: Pure semi-transparent scrim — **never** add `backdrop-filter` on the backdrop itself so child `.my-glass` dialogs retain full blur.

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
npm run ai:check
npm run build
npm run test:packages  # Check packed declarations with NodeNext and Bundler
npm run dev:docs       # Preview apps/docs at http://localhost:5179
npm run dev:playground # Preview apps/playground at http://localhost:5180
npm run build:docs     # Build combined site: Docs (/), Vue Playground (/playground/), Pure HTML (/html/), llms.txt & manifest.json
npm run dev:demo       # Preview apps/demo-html at http://localhost:5178
```

## License

MIT © KOPElan

## Upgrading and verifying 0.3.3

See [the migration notes](CHANGELOG.md) for the Vue ^3.5.13 peer requirement, navigation, locale and density options.

Run `npm ci` and `npm run test:release` to build the combined site, check public types against the locked and minimum Vue versions, run tests, and check the AI rules. The minimum-version check downloads Vue into a temporary directory.

For browser regression tests, serve `apps/demo-html/dist` at port 7071 and run `python scripts/test-docs.py` with Python Playwright and its Chromium browser installed. Set DOCS_URL, BROWSER or BROWSER_PATH to change the address, engine or executable.

## Narrow layouts in 0.3.2

- Opt into `MySegmented responsive` inside a width-constrained parent. Below 384px, decorative icons collapse and tab padding shrinks. Icon-only tabs retain their icons. Long labels scroll horizontally.
- Use `MyAppShell compactTitle` to hide the icon and divider below 380px. Combine with `wrapCenter` for a second row of controls.
- For a single choice with descriptions use `MyRadioGroup variant="card"` with an accessible group name. The optional `icon` slot receives `option`. Row cards wrap at `--my-radio-card-min` (9rem by default).
