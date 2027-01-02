<a href="https://mingyue.pidanlabs.com/ui/en/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="apps/brand/mingyue.svg">
    <img src="apps/brand/mingyue-light.svg" width="112" alt="MingYue">
  </picture>
</a>

# MingYue UI

English · [简体中文](README.zh-CN.md)

[Documentation](https://mingyue.pidanlabs.com/ui/en/) · [Vue Playground](https://mingyue.pidanlabs.com/ui/playground/en/) · [HTML demo](https://mingyue.pidanlabs.com/ui/html/en/) · [MingYue](https://mingyue.pidanlabs.com/en/)

MingYue UI brings the Liquid Glass interface of [MingYue](https://github.com/KOPElan/mingyue) to HTML and Vue 3 projects. Use the CSS and refraction engine on their own, or add **82 Vue components** for responsive navigation, forms, tables and desktop-style windows.

## Relationship with MingYue (明月)

MingYue is a single-binary Linux server manager and personal cloud portal. Its desktop, windows and Dock were the starting point for this library. MingYue now uses the published `@mingyue-ui/*` packages. Shared styles, components and checks for Chromium glass rendering live here. Application-specific layouts stay in MingYue.

## Architecture

| Package / App | Status | Purpose |
| --- | --- | --- |
| [`@mingyue-ui/core`](packages/core) | **v0.3.5** | Zero-framework CSS primitives (`my-*`), dark/light design tokens, unified height scale (`26 / 32 / 36 / 42px`), 8 accent palettes, 5 wallpaper presets, Chromium SVG lens refraction engine (`attachLiquidGlass`, `observeLiquidGlass`), and pure-HTML global bundle |
| [`@mingyue-ui/vue`](packages/vue) | **v0.3.5** | **82 Vue 3 thin wrapper components** (`MyContainer`, `MyGrid`, `MyFlex`, `MyScrollArea`, `MyResponsiveNav`, `MyNavbar`, `MyNavList`, `MyCard`, `MyDock`, `MyWindowModal`, `MyAppShell`, `MyHeaderPortal`, `MyDataTable`, `MyImagePreview`, `MySuggestionList`, `MyDrawer`, `MyConfirmDialog`, `MyCommandPalette`, `MyNotificationBell`, `MyIconPicker`, `MyPathInput`, `MyChipGroup`, `MySegmented`, `MyCapsule`, `MyTooltip`, `MyBreadcrumb`, `MyPagination`, `MyAvatar`, `MyCodeBlock`, `MySparkline`, etc.), `v-my-glass`, `useToast()`, `useConfirm()`, `useAppHeader()` |
| [`@mingyue-ui/ai`](packages/ai) | **v0.3.5** | `llms.txt`, `manifest.json` (82 components), drop-in Agent `SKILL.md`, isomorphic static checker (`checkSource`), and `mingyue-ui` CLI |
| [`@mingyue-ui/docs`](apps/docs) | **v0.3.5** | Chinese and English guides, interactive examples, CSS and API references in 12 sections |
| [`@mingyue-ui/playground`](apps/playground) | **v0.3.5** | Interactive Vue 3 examples in Chinese and English |
| [`apps/demo-html`](apps/demo-html) | **v0.3.5** | Standalone HTML examples in Chinese and English |
| `@mingyue-ui/react` | Roadmap | Future React 18/19 thin wrapper components (`useLiquidGlass` hook & `createPortal` overlays) |

## Quick Start

### Pure HTML (Zero Frameworks, Zero Tailwind)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@mingyue-ui/core@0.3.5/dist/mingyue-ui.css" />
<script src="https://cdn.jsdelivr.net/npm/@mingyue-ui/core@0.3.5/dist/index.global.js"></script>
<script>
  const ui = MingYueUI.initMingYueUI({ defaultMode: 'dark', defaultAccent: 'blue' })
</script>

<div class="my-glass my-pill" data-my-glass>
  <button class="my-btn" data-variant="primary" data-size="sm">Primary</button>
  <button class="my-btn" data-variant="ghost" data-size="sm">Ghost</button>
</div>
```

### Vue 3

```bash
npm install vue@^3.5.13 @mingyue-ui/core@0.3.5 @mingyue-ui/vue@0.3.5
```

```ts
import '@mingyue-ui/core/css'
import '@mingyue-ui/vue/css'
import { createApp } from 'vue'
import { createMingYueLocale, MingYueUIPlugin, ensureLiquidDefsRoot } from '@mingyue-ui/vue'
import App from './App.vue'

ensureLiquidDefsRoot()
createApp(App)
  .use(createMingYueLocale({ locale: 'en' }))
  .use(MingYueUIPlugin)
  .mount('#app')
```

Use `en`, `zh-CN` or `zh-TW` for built-in component labels and calendars. Pass a ref or getter as `locale` to change languages at runtime.

## 4-Layer Optical Surface Rules

Chromium can drop the blur when two ancestors both apply `backdrop-filter`. Choose the surface that fits the element.

1. Use **`.my-glass`** for floating pills, Dock, popovers and dialogs. Enable SVG refraction with `[data-my-glass]` or `v-my-glass`.
2. Use **`.my-capsule`** for button groups and segmented controls inside scrolling content. CSS highlights provide depth without a backdrop filter.
3. Use **`.my-panel`, `.my-subpanel` and `.my-card`** for translucent workspace surfaces. Place `.my-window-glass-bg` behind window content as a sibling.
4. Keep **`.my-modal-backdrop` and `.my-sidebar-backdrop`** translucent. Leave `backdrop-filter` off the backdrop so the dialog can blur its own background.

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
npm run check:docs     # Check styles, types and English translations
npm run dev:docs       # http://localhost:5179/ and http://localhost:5179/en/
npm run dev:playground # Preview apps/playground at http://localhost:5180
npm run build:docs     # Build the bilingual site in apps/demo-html/dist
npm run dev:demo       # Preview apps/demo-html at http://localhost:5178
```

The combined build serves Chinese at `/` and English at `/en/`. Both languages share the same pages and example source. When editing Chinese text, update [the English catalog](apps/i18n/en.json) and run `npm run check:docs`. The build reports missing text and its source file.

## Upgrading and verifying 0.3.5

Upgrade Core and Vue together. Dock counts now move with their icons, notification panels stay within the screen, and dark glass has a softer pointer highlight. For remote search, bind `v-model:query` on `MyCommandPalette`, set `:filterable="false"`, and pass `loading` and grouped items. Local filtering is still the default.

See [the migration notes](CHANGELOG.md) for the Vue ^3.5.13 peer requirement, navigation, locale and density options.

Run `npm ci` and `npm run test:release` to build the combined site, check public types against the locked and minimum Vue versions, run tests, and check the AI rules. The minimum-version check downloads Vue into a temporary directory.

For browser regression tests, serve `apps/demo-html/dist` at port 7071 and run `python scripts/test-docs.py` with Python Playwright and its Chromium browser installed. Set `DOCS_URL`, `BROWSER` or `BROWSER_PATH` to change the address, engine or executable.

## Narrow layouts in 0.3.2

- Opt into `MySegmented responsive` inside a width-constrained parent. Below 384px, decorative icons collapse and tab padding shrinks. Icon-only tabs retain their icons. Long labels scroll horizontally.
- Use `MyAppShell compactTitle` to hide the icon and divider below 380px. Combine with `wrapCenter` for a second row of controls.
- For a single choice with descriptions use `MyRadioGroup variant="card"` with an accessible group name. The optional `icon` slot receives `option`. Row cards wrap at `--my-radio-card-min` (9rem by default).

## License

MIT © KOPElan
