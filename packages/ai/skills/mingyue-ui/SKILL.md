---
name: mingyue-ui
description: Design and implement Liquid Glass UIs using @mingyue-ui/core and @mingyue-ui/vue while enforcing Chromium compositor rules (zero nested backdrop-filter, webkit prefix ordering, dark/light contrast parity).
---

# MingYue UI Agent Skill

Use this skill whenever creating or editing UI templates, stylesheets, or components built on **MingYue UI** (`@mingyue-ui/core`, `@mingyue-ui/vue`).

## 1. Pick the Right Optical Layer

1. **Floating chrome (`<MyGlass>` / `.my-glass`)**: Topbars, Dock, popovers, and modal dialog cards. Uses real `backdrop-filter` and SVG lens refraction in Chromium.
2. **In-canvas controls (`<MyCapsule>` / `.my-capsule`, `<MySegmented>`, `<MyChip>`)**: Button groups and filter bars inside canvases or scrolling containers. **Zero `backdrop-filter`** — safe everywhere.
3. **Calm workspace (`<MyPanel>` / `.my-panel`, `<MyPanel sub>` / `.my-subpanel`, `<MySidebar>`)**: Main cards, tables, forms, sidebars.
4. **Dimming scrims (`.my-modal-backdrop`, `.my-sidebar-backdrop`)**: Pure semi-transparent tint only — **never** add `backdrop-filter` or `backdrop-blur-*`.

## 2. Chromium Compositor Hard Rules

- **Zero nested `backdrop-filter`**: Never put `.my-glass` / `<MyGlass>` / `v-my-glass` inside another glass container or an `overflow-y: auto` scrolling container. Use `<Teleport to="body">` (built into `MyModal`, `MyPopover`, `MyMenu`, `MyCommandPalette`, `MyPathInput`, `MyToastContainer`) or `.my-capsule`.
- **Declare `-webkit-backdrop-filter` first**: Whenever writing custom CSS with `backdrop-filter`, put `-webkit-backdrop-filter` immediately above standard `backdrop-filter` so LightningCSS preserves both.
- **Sibling window blur**: Keep `.my-window-glass-bg` as a sibling behind window contents inside `.my-window-shell` (never on the wrapper itself).
- **Dark & Light theme parity**: Avoid hardcoded `bg-white/10 backdrop-blur-*` utilities. Use `.my-panel`, `.my-subpanel`, `.my-popover`, and mark fixed dark code/terminal islands with `.keep-light-text`.

## 3. Proven MingYue Page Patterns

- **3-Pane Split Workbench**: `<MySplitLayout>` with collapsible left navigation `<MySidebar side="left">`, scrolling center main panel, and collapsible right summary/inspector `<MySidebar side="right">`.
- **Locked Toolbar + Independent Scroll**: Keep page toolbars outside the scrolling table viewport so rows never jump on selection.
- **Floating Icon-Only Action Capsule**: For compact document/task views, mount a single `position: absolute` capsule in the outer non-scrolling container with icon-only `MyButton` controls.
- **App Window + Portal Header**: Render apps inside `<MyWindowModal>` (or `<MyAppShell>` fullscreen), projecting centered search via `<MyHeaderPortal position="center">` and registering refresh via `useAppHeader({ refresh })`.

## 4. Mandatory Verification Step

After editing UI files, run the static guardrail checker before finishing:

```bash
npx @mingyue-ui/ai check src/
```

Fix every `error` diagnostic (use `<!-- mingyue-ui-disable-next-line -->` or `/* mingyue-ui-disable-next-line */` only for documented exceptions).
